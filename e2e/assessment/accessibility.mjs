import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { startFlow, generateReport } from 'lighthouse';
import desktop from 'lighthouse/core/config/desktop-config.js';
import puppeteer from 'puppeteer-core';
import { chromium, expect, request } from '@playwright/test';

const output = resolve(process.argv[2] ?? 'target/member-c-accessibility');
const demo = process.argv[3] === 'demo';
const ui = 'http://127.0.0.1:4200';
const origin = demo ? 'http://127.0.0.1:4210' : ui;
const direct = 'http://127.0.0.1:9966/petclinic/api/';
const ownerName = 'George Franklin';
const categories = ['accessibility', 'best-practices', 'seo'];
const viewport = { width: 1350, height: 940 };
const password = process.env.PETCLINIC_LOCAL_ADMIN_PASSWORD;
const httpCredentials = demo ? undefined : { username: 'admin', password };

if (!demo) assert(password, 'Set PETCLINIC_LOCAL_ADMIN_PASSWORD for the local synthetic Owner account');
await mkdir(output, { recursive: false });
const json = (name, value) => writeFile(resolve(output, name), JSON.stringify(value, null, 2));

async function fixture() {
  const api = await request.newContext({ baseURL: direct, httpCredentials });
  async function jsonResponse(response, status) {
    assert.equal(response.status(), status, new URL(response.url()).pathname);
    return response.json();
  }
  try {
    const start = await jsonResponse(await api.get('owners/1'), 200);
    assert.deepEqual([start.id, start.firstName, start.lastName], [1, 'George', 'Franklin']);
    assert(start.pets.some(({ id, name }) => id === 1 && name === 'Leo'));
    const nonce = Date.now().toString(36);
    const makePet = async (state) => jsonResponse(await api.post('owners/1/pets', {
      data: { name: `A11y-${state}-${nonce}`, birthDate: '2020-01-02', type: { id: 1, name: 'cat' } },
    }), 201);
    const empty = await makePet('first');
    const populated = await makePet('history');
    const visits = [];
    for (const date of ['2025-10-01', '2025-10-02']) {
      const description = `A11y history ${date} ${nonce}`;
      visits.push(await jsonResponse(await api.post(`owners/1/pets/${populated.id}/visits`, {
        data: { date, description },
      }), 201));
    }
    for (const [pet, expected] of [[empty, []], [populated, visits]]) {
      const stored = await jsonResponse(await api.get(`owners/1/pets/${pet.id}`), 200);
      assert.equal(stored.ownerId, 1);
      assert.equal(stored.name, pet.name);
      assert.deepEqual(stored.visits.map(v => v.id).sort(), expected.map(v => v.id).sort());
    }
    return { ownerId: 1, ownerName, empty, populated, visits };
  } finally {
    await api.dispose();
  }
}

async function shownHistory(container, visits) {
  await expect(container.locator('tbody tr')).toHaveCount(visits.length);
  if (!visits.length) await expect(container.getByText('No visits yet.', { exact: true })).toBeVisible();
  for (const visit of visits) {
    const row = container.getByRole('row').filter({ hasText: visit.description });
    await expect(row.getByRole('cell', { name: visit.date, exact: true })).toBeVisible();
  }
}

function clinicStates({ empty, populated, visits }) {
  const visit = (id, cases, pet, records) => ({
    id, cases, path: `/petclinic/pets/${pet.id}/visits/add`, heading: 'New Visit',
    api: `/petclinic/api/pets/${pet.id}`,
    ready: async page => {
      await expect(page.locator('app-visit-add table tbody tr').first().getByRole('cell')).toHaveText([
        pet.name, pet.birthDate, pet.type.name, ownerName,
      ]);
      await shownHistory(page.locator('app-visit-add app-visit-list'), records);
      await expect(page.locator('#description')).toHaveValue('');
      return { petId: pet.id, pet: pet.name, visitIds: records.map(v => v.id) };
    },
  });
  return [
    {
      id: 'add-pet', cases: ['UC-1'], path: '/petclinic/owners/1/pets/add', heading: 'Add Pet',
      api: '/petclinic/api/owners/1',
      ready: async page => {
        await expect(page.locator('#owner_name')).toHaveValue(ownerName);
        await expect(page.locator('#typeId option').filter({ hasText: /^cat$/ })).toHaveCount(1);
        return { ownerName, types: await page.locator('#typeId option').allTextContents() };
      },
    },
    visit('new-visit-empty', ['UC-2'], empty, []),
    {
      id: 'edit-pet', cases: ['UC-3'], path: `/petclinic/pets/${empty.id}/edit`, heading: 'Pet',
      api: `/petclinic/api/pets/${empty.id}`,
      ready: async page => {
        await expect(page.locator('#owner_name')).toHaveValue(ownerName);
        await expect(page.locator('#name')).toHaveValue(empty.name);
        await expect(page.locator('#birthDate')).toHaveValue(/2020.01.02/);
        await expect(page.locator('#type1')).toHaveValue(empty.type.name);
        return { petId: empty.id, pet: empty.name, birthDate: empty.birthDate, type: empty.type.name, ownerName };
      },
    },
    {
      id: 'owners-filtered', cases: ['UC-5'], path: '/petclinic/owners', heading: 'Owners',
      api: '/petclinic/api/owners?lastName=Frank',
      prepare: async page => {
        await expect(page.locator('#ownersTable .ownerFullName a')).toHaveCount(10);
        await page.getByLabel('Last name').fill('Frank');
        await page.getByRole('button', { name: 'Find Owner', exact: true }).click();
      },
      ready: async page => {
        await expect(page.getByLabel('Last name')).toHaveValue('Frank');
        const links = page.locator('#ownersTable .ownerFullName a');
        await expect(links).toHaveText([ownerName]);
        await expect(links).toHaveAttribute('href', '/petclinic/owners/1');
        return { prefix: 'Frank', results: await links.allTextContents(), ownerId: 1 };
      },
    },
    {
      id: 'owner-detail', cases: ['UC-4', 'UC-5'], path: '/petclinic/owners/1', heading: 'Owner Information',
      api: '/petclinic/api/owners/1', selectOwner: true,
      ready: async page => {
        await expect(page.locator('strong.ownerFullName')).toHaveText(ownerName);
        const card = page.locator('app-pet-list').filter({ has: page.getByRole('cell', { name: populated.name, exact: true }) });
        await shownHistory(card.locator('app-visit-list'), visits);
        for (const name of ['Edit Pet', 'Add Visit']) await expect(card.getByRole('button', { name, exact: true })).toBeVisible();
        return { ownerName, petId: populated.id, pet: populated.name, visitIds: visits.map(v => v.id) };
      },
    },
    visit('new-visit-history', ['UC-4', 'UC-6'], populated, visits),
  ];
}

const data = demo ? null : await fixture();
const states = demo ? ['before', 'after'].map(id => ({
  id: `demo-${id}`, cases: [], path: `/${id}.html`, heading: 'Edit Pet',
  ready: async page => {
    await expect(page.locator('#type1')).toHaveValue('cat');
    return { correction: await page.locator('label[for="type1"]').count() };
  },
})) : clinicStates(data);

const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const browser = await puppeteer.launch({
  executablePath: chromium.executablePath(), headless: true,
  args: ['--no-first-run', '--disable-background-networking'],
});
const rows = [];
try {
  const pw = await chromium.connectOverCDP(browser.wsEndpoint());
  const context = await pw.newContext({ viewport, httpCredentials, serviceWorkers: 'block' });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    return url.origin === origin || url.protocol === 'data:' ? route.continue() : route.abort();
  });
  await json('conditions.json', {
    revision, frontendRevision: demo ? null : '9b5c39c0ec4f04b2ceee40611ccf4a39af46e4fe',
    fixture: data, chromium: pw.version(), node: process.version, viewport, device: 'desktop',
    throttling: 'provided, no network or CPU emulation', authentication: demo ? 'none' : 'local Owner HTTP Basic via Chromium',
  });

  for (const state of states) {
    const row = { id: state.id, cases: state.cases, url: origin + state.path };
    rows.push(row);
    const page = await context.newPage();
    try {
      await page.goto(origin);
      const target = (await browser.pages()).find(candidate => candidate.url() === page.url());
      assert(target, 'Could not find assessment CDP target');
      const flow = await startFlow(target, {
        config: desktop,
        flags: { onlyCategories: categories, disableStorageReset: true, throttlingMethod: 'provided', logLevel: 'error' },
      });
      const navigate = async () => {
        const protectedResponse = state.api && page.waitForResponse(response => {
          const url = new URL(response.url());
          return url.pathname + url.search === state.api && response.status() !== 401;
        });
        const destination = state.selectOwner ? '/petclinic/owners' : state.path;
        const response = await page.goto(origin + destination, { waitUntil: 'load' });
        assert.equal(response.status(), 200);
        if (state.selectOwner) {
          await states.find(candidate => candidate.id === 'owners-filtered').prepare(page);
          const george = page.getByRole('link', { name: ownerName, exact: true });
          await expect(george).toHaveAttribute('href', '/petclinic/owners/1');
          await george.click();
        }
        await state.prepare?.(page);
        if (protectedResponse) assert.equal((await protectedResponse).status(), 200);
      };
      const ready = async () => {
        await expect(page).toHaveURL(row.url);
        await expect(page.getByRole('heading', { name: state.heading, exact: true })).toBeVisible();
        await expect(page.locator('.alert-danger')).toHaveCount(0);
        return state.ready(page);
      };

      await navigate();
      row.axeState = await ready();
      const axe = await new AxeBuilder({ page }).analyze();
      await json(`${state.id}.axe.json`, axe);
      row.axe = Object.fromEntries(['violations', 'passes', 'incomplete', 'inapplicable'].map(key => [key, axe[key].length]));
      row.axeVersion = axe.testEngine.version;
      row.violations = axe.violations.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.length }));

      if (state.prepare || state.selectOwner) {
        await flow.snapshot({ name: 'Validated interactive state' });
        row.snapshotState = await ready();
      }
      await flow.navigate(async () => {
        await navigate();
        row.navigationState = await ready();
      }, { name: 'Authenticated navigation and checked render' });
      row.finalState = await ready();
      const result = await flow.createFlowResult();
      await json(`${state.id}.lighthouse-flow.json`, result);
      await writeFile(resolve(output, `${state.id}.lighthouse-flow.html`), await flow.generateReport());
      for (const step of result.steps) {
        const lhr = step.lhr;
        assert(!lhr.runtimeError, JSON.stringify(lhr.runtimeError));
        assert.equal(lhr.finalDisplayedUrl, row.url);
        const suffix = `${state.id}.lighthouse-${lhr.gatherMode}`;
        await json(`${suffix}.json`, lhr);
        await writeFile(resolve(output, `${suffix}.html`), generateReport(lhr, 'html'));
        row[lhr.gatherMode] = {
          scores: Object.fromEntries(categories.map(category => [category, lhr.categories[category]?.score ?? null])),
          version: lhr.lighthouseVersion, finalUrl: lhr.finalDisplayedUrl, warnings: lhr.runWarnings,
        };
      }
    } catch (error) {
      row.error = String(error.stack ?? error);
      process.exitCode = 1;
    } finally {
      await json('summary.json', rows);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
