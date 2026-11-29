import encoding from 'k6/encoding';
import exec from 'k6/execution';
import http from 'k6/http';
import { sleep } from 'k6';
import { Counter, Gauge, Rate } from 'k6/metrics';

const { PERF_RUN_ID, PERF_PET_ID, PERF_VUS, PERF_MODE, PETCLINIC_LOCAL_ADMIN_PASSWORD } = __ENV;
const vus = Number(PERF_VUS);
const smoke = PERF_MODE === 'smoke';
if (!/^p7-[a-z0-9]{12}-[0-9]{2}$/.test(PERF_RUN_ID || '') ||
    !/^[1-9][0-9]*$/.test(PERF_PET_ID || '') || ![1, 5].includes(vus) ||
    !['smoke', 'measured'].includes(PERF_MODE)) {
    throw new Error('Supply the documented run ID, fixture ID, VU count and mode.');
}
if (!PETCLINIC_LOCAL_ADMIN_PASSWORD) {
    throw new Error('Supply the synthetic Owner-admin password in the process environment.');
}

const visitDate = '2026-12-15';
const endpoint = `http://127.0.0.1:9966/petclinic/api/owners/1/pets/${PERF_PET_ID}/visits`;
const authorization = `Basic ${encoding.b64encode(`admin:${PETCLINIC_LOCAL_ADMIN_PASSWORD}`)}`;
const started = new Counter('book_visit_started');
const unexpected = new Rate('book_visit_unexpected');
const scenarioStart = new Gauge('book_visit_scenario_start_ms');
const limit = vus === 1 ? 500 : 750;

export const options = {
    scenarios: {
        book_visit: smoke
            ? { executor: 'per-vu-iterations', vus: 1, iterations: 1, maxDuration: '20s' }
            : { executor: 'constant-vus', vus, duration: '62s', gracefulStop: '12s' },
    },
    thresholds: {
        http_req_duration: [`p(95)<=${limit}`],
        book_visit_unexpected: ['rate<0.01'],
    },
    maxRedirects: 0,
    summaryTrendStats: ['min', 'med', 'avg', 'p(95)', 'max'],
    summaryTimeUnit: 'ms',
};

http.setResponseCallback(http.expectedStatuses(201));

function classify(response, description) {
    if (response.status === 0) {
        return { outcome: 'transport', id: 0 };
    }
    if ([401, 403].includes(response.status)) {
        return { outcome: 'authentication', id: 0 };
    }
    if (response.status !== 201) {
        return { outcome: 'unexpected_http', id: 0 };
    }
    let visit;
    try {
        visit = response.json();
    } catch (_) {
        return { outcome: 'invalid_body', id: 0 };
    }
    if (!visit || !Number.isSafeInteger(visit.id) || visit.id < 1) {
        return { outcome: 'invalid_id', id: 0 };
    }
    if (visit.petId !== Number(PERF_PET_ID)) {
        return { outcome: 'incorrect_association', id: visit.id };
    }
    if (visit.date !== visitDate || visit.description !== description) {
        return { outcome: 'incorrect_fields', id: visit.id };
    }
    return { outcome: 'success', id: visit.id };
}

export default function () {
    const vu = String(exec.vu.idInTest);
    if (exec.vu.iterationInScenario === 0) {
        scenarioStart.add(exec.scenario.startTime, { vu_id: vu });
    }
    const description = `${PERF_RUN_ID}-v${vu}-i${String(exec.vu.iterationInScenario + 1).padStart(4, '0')}`;
    const tags = { visit_marker: description, vu_id: vu };
    started.add(1, tags);
    const response = http.post(endpoint, JSON.stringify({ date: visitDate, description }), {
        headers: { Authorization: authorization, 'Content-Type': 'application/json' },
        timeout: '10s',
        tags: { ...tags, name: 'W2 Book Visit' },
    });
    const { outcome, id } = classify(response, description);
    unexpected.add(outcome !== 'success', { ...tags, outcome, visit_id: String(id), status: String(response.status) });
    sleep(1);
}
