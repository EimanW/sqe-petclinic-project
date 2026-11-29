import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout } from 'node:timers/promises';

const [command, path] = process.argv.slice(2);
assert(path && ['prepare', 'collect', 'shutdown'].includes(command), 'Usage: zap-passive.mjs prepare|collect|shutdown <existing private output directory>');
const output = resolve(path);
const proxy = 'http://127.0.0.1:9088';
const site = 'http://127.0.0.1:4200';
const contextName = 'PetClinic-Phase6';
const scope = '^http://127\\.0\\.0\\.1:4200(?:/.*)?$';

async function api(component, kind, name, params = {}) {
  const url = new URL(`/JSON/${component}/${kind}/${name}/`, proxy);
  url.search = new URLSearchParams(params);
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  const result = await response.json();
  assert(response.ok && !result.code, `ZAP ${component}/${name} failed with HTTP ${response.status} ${result.code ?? ''}`);
  return result;
}

function save(name, data) {
  return writeFile(resolve(output, name), JSON.stringify(data, null, 2));
}

function reviewPath(pathname) {
  return pathname.startsWith('/@fs/') ? '/@fs/[local-build-path]' : pathname;
}

if (command === 'prepare') {
  await api('core', 'action', 'setMode', { mode: 'safe' });
  await api('context', 'action', 'newContext', { contextName });
  await api('context', 'action', 'includeInContext', { contextName, regex: scope });
  await api('context', 'action', 'setContextInScope', { contextName, booleanInScope: true });
  await api('pscan', 'action', 'setScanOnlyInScope', { onlyInScope: true });
  const mode = await api('core', 'view', 'mode');
  const onlyInScope = await api('pscan', 'view', 'scanOnlyInScope');
  assert.equal(mode.mode, 'safe');
  assert.equal(String(onlyInScope.scanOnlyInScope), 'true');
  await save('zap-conditions.json', {
    proxy, site, scope, mode, onlyInScope, version: await api('core', 'view', 'version'),
    passiveScanners: await api('pscan', 'view', 'scanners'),
  });
} else if (command === 'collect') {
  assert.equal((await api('core', 'view', 'mode')).mode, 'safe');
  const queue = [];
  for (let i = 0; i < 90; i++) {
    const { recordsToScan } = await api('pscan', 'view', 'recordsToScan');
    queue.push({ utc: new Date().toISOString(), remaining: Number(recordsToScan) });
    if (queue.length >= 2 && queue.slice(-2).every(point => point.remaining === 0)) break;
    await setTimeout(1000);
  }
  await save('zap-passive-queue.json', queue);
  assert(queue.slice(-2).every(point => point.remaining === 0), 'Passive queue has remaining records');

  const { messages } = await api('core', 'view', 'messages', { baseurl: site, count: 10000 });
  // ZAP returns headers and bodies. Persist only method, path, status and evidence ID.
  const captured = messages.map(({ id, requestHeader, responseHeader }) => {
    const [method, target] = requestHeader.split('\r\n')[0].split(' ');
    const url = new URL(target, site);
    assert.equal(url.origin, site);
    const status = Number(responseHeader.split(' ')[1]) || null;
    return { id, method, path: reviewPath(url.pathname), status };
  });
  await save('zap-sanitized-traffic.json', captured);
  const writes = captured.filter(row => row.method === 'POST' && row.status === 201);
  const pet = writes.find(row => /^\/petclinic\/api\/owners\/1\/pets$/.test(row.path));
  const visit = writes.find(row => /^\/petclinic\/api\/owners\/1\/pets\/\d+\/visits$/.test(row.path));
  assert(pet && visit, 'Expected both workflow writes among the captured 201 responses');

  const { alerts } = await api('alert', 'view', 'alerts', { baseurl: site, count: 10000 });
  await save('zap-sanitized-alerts.json', alerts.map(({ id, pluginId, name, risk, confidence, url, method }) => ({
    id, pluginId, name, risk, confidence, method, path: reviewPath(new URL(url, site).pathname),
  })));
  for (const [template, extension] of [['traditional-html', 'html'], ['traditional-json', 'json']]) {
    const report = await api('reports', 'action', 'generate', {
      title: 'PetClinic W1 and W2 passive assessment', template, sites: site,
      reportDir: output, reportFileName: `zap-original.${extension}`, display: false,
    });
    await save(`zap-${extension}-report-command.json`, report);
  }
} else {
  await api('core', 'action', 'shutdown');
}
