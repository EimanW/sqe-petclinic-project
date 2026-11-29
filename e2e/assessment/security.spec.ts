import { expect, type BrowserContext, type Response } from '@playwright/test';
import {
  button, cat, enterDate, evidence, fullName, history, openAddPet, openVisit, ownerPath,
  ownerReady, petCard, petPath, responseFor, savePet, test, visitHistory,
} from '../tests/member-c-fixtures.js';

const ui = 'http://127.0.0.1:4200';
const direct = 'http://127.0.0.1:9966/petclinic/api/';
const owner = 'George Franklin';
const proxy = { server: 'http://127.0.0.1:9088', bypass: '<-loopback>' };
const proxyEnabled = process.env.PETCLINIC_PASSIVE_PROXY === '1';
const unexpectedDetail = /(?:\b\w*Exception\b|org\.springframework|java\.lang|stacktrace)/i;

async function localOnly(context: BrowserContext) {
  await context.route('**/*', route => new URL(route.request().url()).origin === ui ? route.continue() : route.abort());
}

function responseRecord(response: Response) {
  return { method: response.request().method(), path: new URL(response.url()).pathname, status: response.status() };
}

test('SEC-W1-W2: five role decisions across Owners, Add Pet and New Visit', async ({
  browser, clinic, httpCredentials, playwright,
}, info) => {
  const password = process.env.PETCLINIC_LOCAL_VET_PASSWORD;
  if (!password) throw new Error('Set PETCLINIC_LOCAL_VET_PASSWORD for the local synthetic Vet account.');
  const vetCredentials = { username: 'vet', password };
  const anon = await playwright.request.newContext({ baseURL: direct, httpCredentials: undefined });
  const vetApi = await playwright.request.newContext({ baseURL: direct, httpCredentials: vetCredentials });
  const ownerContext = await browser.newContext({
    baseURL: ui, httpCredentials, proxy: proxyEnabled ? proxy : undefined, serviceWorkers: 'block',
  });
  const vetContext = await browser.newContext({ baseURL: ui, httpCredentials: vetCredentials, serviceWorkers: 'block' });

  try {
    await Promise.all([localOnly(ownerContext), localOnly(vetContext)]);
    const challenge = await anon.get('owners');
    const vetIdentity = await vetApi.get('vets');
    const vetOwnerDenial = await vetApi.get('owners');
    const ownerVets = await clinic.api.get('vets');
    await evidence(info, 'role-corroboration', {
      anonymousOwners: challenge.status(), challengeScheme: challenge.headers()['www-authenticate']?.split(' ')[0],
      vetVets: vetIdentity.status(), vetOwners: vetOwnerDenial.status(), ownerVets: ownerVets.status(),
      ownerBrowserProxy: proxyEnabled ? proxy : null,
    });
    expect(challenge.status()).toBe(401);
    expect(challenge.headers()['www-authenticate']).toMatch(/^Basic\b/);
    expect(vetIdentity.status()).toBe(200);
    expect(vetOwnerDenial.status()).toBe(403);
    // The seeded admin holds both Owner and Vet roles. The vet account lacks the Owner role.
    expect(ownerVets.status()).toBe(200);

    const page = await ownerContext.newPage();
    const vetPage = await vetContext.newPage();
    const before = await clinic.snapshot(1, [1]);
    const decisions: {
      id: string; expected: number[]; observed: ReturnType<typeof responseRecord>[];
      ownerId?: number; petId?: number; visitId?: number; visible?: string; internalDetail?: boolean;
    }[] = [];

    await test.step('SEC-ROLE-01 · Owner administrator reads Owners and the intended household', async () => {
      const [list] = await Promise.all([responseFor(page, 'GET', 'owners'), page.goto('/petclinic/owners')]);
      const [detail] = await Promise.all([
        responseFor(page, 'GET', ownerPath(1)), page.getByRole('link', { name: owner, exact: true }).click(),
      ]);
      await ownerReady(page, 1, owner);
      await petCard(page, before.pets[0]);
      expect(fullName(before.owner)).toBe(owner);
      for (const result of [list, detail]) expect(result.status()).toBe(200);
      decisions.push({ id: 'SEC-ROLE-01', expected: [200, 200], observed: [list, detail].map(responseRecord) });
    });

    const input = { name: 'C6W1-' + clinic.token, birthDate: clinic.date(-35), type: cat };
    const pet = await test.step('SEC-ROLE-02 · Owner administrator adds and verifies the Pet', async () => {
      expect(before.owner.pets.some(item => item.name === input.name)).toBe(false);
      await openAddPet(page, 1, owner);
      await page.locator('#name').fill(input.name);
      await enterDate(page.locator('#birthDate'), input.birthDate);
      await page.locator('#typeId').selectOption({ label: cat.name });
      const [response, created] = await Promise.all([
        responseFor(page, 'POST', 'owners/1/pets'), savePet(page, info, clinic, input),
      ]);
      const state = await clinic.snapshot(1, [created.id]);
      expect(state.owner.pets.map(item => item.id)).toEqual([...before.owner.pets.map(item => item.id), created.id]);
      decisions.push({ id: 'SEC-ROLE-02', expected: [201], observed: [responseRecord(response)], petId: created.id, ownerId: 1 });
      return created;
    });

    await test.step('SEC-ROLE-03 · Owner administrator books and verifies a Visit on that Pet', async () => {
      await openVisit(page, pet, owner);
      await history(visitHistory(page), []);
      const date = clinic.date();
      const description = 'C6-W2 preventive care ' + clinic.token;
      const endpoint = petPath(1, pet.id) + '/visits';
      await enterDate(page.locator('#date'), date);
      await page.locator('#description').fill(description);
      const [response] = await Promise.all([
        responseFor(page, 'POST', endpoint), button(page.locator('#visit'), 'Add Visit').click(),
      ]);
      expect(response.status()).toBe(201);
      const { id } = await response.json();
      const read = await clinic.get<{ id: number; date: string; description: string; petId?: number }>(`visits/${id}`);
      expect(read).toMatchObject({ id, date, description });
      const { pets: [stored] } = await clinic.snapshot(1, [pet.id]);
      expect(stored.visits).toMatchObject([{ id, date, description }]);
      await ownerReady(page, 1, owner);
      await history((await petCard(page, pet)).locator('app-visit-list'), [{ id, date, description }]);
      await evidence(info, 'w2-persisted', { read, stored });
      decisions.push({ id: 'SEC-ROLE-03', expected: [201], observed: [responseRecord(response)], petId: pet.id, visitId: id });
    });

    const beforeDenials = await clinic.snapshot(1, [pet.id]);
    try {
      await test.step('SEC-ROLE-04 · Vet administrator receives 403 on Owners', async () => {
        const [response] = await Promise.all([
          responseFor(vetPage, 'GET', 'owners'),
          (async () => {
            await vetPage.goto('/petclinic/welcome');
            await button(vetPage, 'Owners').click();
            await vetPage.getByRole('link', { name: 'Search', exact: true }).click();
          })(),
        ]);
        const body = await response.text();
        await expect(vetPage.getByRole('heading', { name: 'Owners', exact: true })).toBeVisible();
        await expect(vetPage.getByRole('link', { name: owner, exact: true })).toHaveCount(0);
        const visible = await vetPage.locator('app-owner-list').innerText();
        const status = responseRecord(response);
        decisions.push({ id: 'SEC-ROLE-04', expected: [403], observed: [status], visible, internalDetail: unexpectedDetail.test(body + visible) });
        expect(status.status).toBe(403);
        expect(body + visible).not.toMatch(unexpectedDetail);
        expect(body + visible).not.toContain(owner);
      });

      await test.step('SEC-ROLE-05 · Vet administrator receives sanitized 403 on the saved New Visit route', async () => {
        const savedPath = `/petclinic/pets/${pet.id}/visits/add`;
        const [response] = await Promise.all([
          responseFor(vetPage, 'GET', `pets/${pet.id}`), vetPage.goto(savedPath),
        ]);
        const body = await response.text();
        const alert = vetPage.locator('app-visit-add .alert-danger');
        await expect(alert).toBeVisible();
        await expect(alert).toContainText('403');
        const status = responseRecord(response);
        const visible = await alert.innerText();
        decisions.push({ id: 'SEC-ROLE-05', expected: [403], observed: [status], visible, internalDetail: unexpectedDetail.test(body + visible) });
        expect(status.status).toBe(403);
        expect(body + visible).not.toMatch(unexpectedDetail);
        const screen = await vetPage.locator('app-visit-add').innerText();
        for (const value of [owner, pet.name, beforeDenials.pets[0].visits[0].description]) {
          expect(body + screen).not.toContain(value);
        }
      });
    } finally {
      const afterDenials = await clinic.snapshot(1, [pet.id]);
      await evidence(info, 'role-decisions', decisions);
      await evidence(info, 'denial-state-comparison', { before: beforeDenials, after: afterDenials });
      expect(afterDenials).toEqual(beforeDenials);
    }
  } finally {
    await Promise.all([ownerContext.close(), vetContext.close(), anon.dispose(), vetApi.dispose()]);
  }
});
