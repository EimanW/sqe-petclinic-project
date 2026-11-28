import { randomBytes } from 'node:crypto';
import { expect, test as base, type APIRequestContext, type Locator, type Page, type Request, type TestInfo } from '@playwright/test';

const ui = '/petclinic';
const apiPath = ui + '/api/';
const direct = 'http://127.0.0.1:9966' + apiPath;
export const ownerPath = (id: number) => `owners/${id}`;
export const petPath = (ownerId: number, petId: number) => `${ownerPath(ownerId)}/pets/${petId}`;
export const cat = { id: 1, name: 'cat' };
export const dog = { id: 2, name: 'dog' };

type Visit = { id: number; date: string; description: string; petId?: number };
type PetInput = { name: string; birthDate: string; type: typeof cat };
export type Pet = PetInput & { id: number; ownerId: number; visits: Visit[] };
type Owner = { id: number; firstName: string; lastName: string; pets: Pet[] };
export const fullName = (owner: Owner) => `${owner.firstName} ${owner.lastName}`;
export const ids = (items: { id: number }[]) => items.map(item => item.id);
const byId = <T extends { id: number }>(items: T[]) => [...items].sort((a, b) => a.id - b.id);
const normalizePet = (pet: Pet) => ({ ...pet, visits: byId(pet.visits) });

class Clinic {
  readonly token = randomBytes(4).toString('hex');
  private readonly today = new Date();

  constructor(readonly api: APIRequestContext, readonly setup: APIRequestContext) {}

  date(offset = 0) {
    const date = new Date(this.today);
    date.setDate(date.getDate() + offset);
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
      .map(value => String(value).padStart(2, '0')).join('-');
  }

  async get<T>(path: string, status = 200): Promise<T> {
    const response = await this.api.get(path);
    expect(response.status(), `Direct GET ${path}`).toBe(status);
    return (status === 200 ? await response.json() : undefined) as T;
  }

  async owners() {
    return byId(await this.get<Owner[]>('owners'));
  }

  async snapshot(ownerId: number, petIds: number[]) {
    const raw = await this.get<Owner>(ownerPath(ownerId));
    expect(raw.id).toBe(ownerId);
    const owner = { ...raw, pets: byId(raw.pets.map(normalizePet)) };
    const pets = await Promise.all(petIds.map(async id => {
      const pet = normalizePet(await this.get<Pet>(petPath(ownerId, id)));
      expect(pet).toMatchObject({ id, ownerId });
      expect(owner.pets.find(item => item.id === id)).toEqual(pet);
      for (const visit of pet.visits) {
        if (visit.petId !== undefined) expect(visit.petId).toBe(id);
      }
      return pet;
    }));
    return { owner, pets };
  }

  async createPet(input: PetInput) {
    const response = await this.setup.post('owners/1/pets', { data: input });
    expect(response.status()).toBe(201);
    const pet: Pet = await response.json();
    expect(pet.id).toBeGreaterThan(0);
    const { pets: [stored] } = await this.snapshot(1, [pet.id]);
    expect(stored).toMatchObject({ ...input, visits: [] });
    return stored;
  }

  async priorVisit(pet: Pet, date: string, description: string) {
    const response = await this.setup.post(petPath(pet.ownerId, pet.id) + '/visits', { data: { date, description } });
    expect(response.status()).toBe(201);
    const visit: Visit = await response.json();
    expect(visit.id).toBeGreaterThan(0);
    const { pets: [stored] } = await this.snapshot(pet.ownerId, [pet.id]);
    expect(stored.visits).toMatchObject([{ id: visit.id, date, description }]);
    return stored;
  }
}

export const test = base.extend<{ clinic: Clinic }>({
  httpCredentials: async ({}, use) => {
    const password = process.env.PETCLINIC_LOCAL_ADMIN_PASSWORD;
    if (!password) throw new Error('Set PETCLINIC_LOCAL_ADMIN_PASSWORD for the locally seeded account.');
    await use({ username: 'admin', password });
  },
  clinic: async ({ playwright, httpCredentials }, use) => {
    const api = await playwright.request.newContext({ baseURL: direct, httpCredentials });
    const setup = await playwright.request.newContext({ baseURL: direct, httpCredentials });
    try {
      await use(new Clinic(api, setup));
    } finally {
      await Promise.all([api.dispose(), setup.dispose()]);
    }
  },
});

export async function evidence(info: TestInfo, name: string, value: unknown) {
  await info.attach(name, { body: JSON.stringify(value, null, 2), contentType: 'application/json' });
}

export async function readOnly(page: Page, info: TestInfo, snapshot: () => Promise<object>, action: () => Promise<void>) {
  const before = await snapshot();
  await evidence(info, 'state-before', before);
  const writes: { method: string; path: string }[] = [];
  const collect = (request: Request) => {
    const { pathname } = new URL(request.url());
    if (pathname.startsWith(apiPath) && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method())) {
      writes.push({ method: request.method(), path: pathname });
    }
  };
  page.context().on('request', collect);
  try {
    await action();
  } finally {
    try {
      const after = await snapshot();
      await evidence(info, 'state-after', after);
      expect.soft(after, 'Independent persisted state').toEqual(before);
    } finally {
      page.context().off('request', collect);
      await evidence(info, 'browser-write-requests', writes);
      expect.soft(writes, 'Assessed browser writes').toEqual([]);
    }
  }
}

export function responseFor(page: Page, method: 'GET' | 'POST', relative: string) {
  return page.waitForResponse(response => {
    const { pathname, search } = new URL(response.url());
    return response.request().method() === method && pathname + search === apiPath + relative && response.status() !== 401;
  });
}

export async function getThrough(page: Page, relative: string, action: () => Promise<unknown>, status = 200) {
  const [response] = await Promise.all([responseFor(page, 'GET', relative), action()]);
  expect.soft(response.status(), `Browser GET ${relative}`).toBe(status);
}

export const button = (page: Page | Locator, name: string) => page.getByRole('button', { name, exact: true });
export const heading = (page: Page, name: string) => page.getByRole('heading', { name, exact: true });

export async function ownerReady(page: Page, ownerId: number, name: string) {
  await expect(page).toHaveURL(new RegExp(`/petclinic/owners/${ownerId}$`));
  await expect(heading(page, 'Owner Information')).toBeVisible();
  await expect(page.locator('strong.ownerFullName')).toHaveText(name);
}

export async function openOwner(page: Page, id: number, name: string) {
  await getThrough(page, ownerPath(id), () => page.goto(`${ui}/${ownerPath(id)}`));
  await ownerReady(page, id, name);
}

export async function petCard(page: Page, pet: PetInput) {
  const card = page.locator('app-pet-list')
    .filter({ has: page.getByRole('cell', { name: pet.name, exact: true }) })
    .filter({ has: page.getByRole('cell', { name: pet.birthDate, exact: true }) })
    .filter({ has: page.getByRole('cell', { name: pet.type.name, exact: true }) });
  await expect(card).toHaveCount(1);
  await expect(card).toBeVisible();
  return card;
}

export async function openAddPet(page: Page, ownerId: number, ownerName: string) {
  await getThrough(page, ownerPath(ownerId), () => button(page, 'Add New Pet').click());
  await expect(page).toHaveURL(new RegExp(`/petclinic/owners/${ownerId}/pets/add$`));
  await expect(heading(page, 'Add Pet')).toBeVisible();
  await expect(page.locator('#owner_name')).toHaveValue(ownerName);
  await expect(page.locator('#owner_name')).toHaveAttribute('readonly', '');
}

export async function enterDate(field: Locator, date: string) {
  await field.fill(date.replaceAll('-', '/'));
  await field.press('Tab');
}

export async function savePet(page: Page, info: TestInfo, clinic: Clinic, input: PetInput) {
  const [response] = await Promise.all([
    responseFor(page, 'POST', 'owners/1/pets'),
    button(page, 'Save Pet').click(),
  ]);
  const body = await response.json();
  await evidence(info, 'w1-response', { status: response.status(), body });
  expect.soft(response.status()).toBe(201);
  expect(body.id).toBeGreaterThan(0);
  const after = await clinic.snapshot(1, [body.id]);
  await evidence(info, 'w1-persisted-pet', after);
  const [pet] = after.pets;
  expect(pet).toMatchObject({ ...input, ownerId: 1, visits: [] });
  await ownerReady(page, 1, 'George Franklin');
  await petCard(page, pet);
  return pet;
}

export async function openVisit(page: Page, pet: Pet, ownerName: string) {
  const card = await petCard(page, pet);
  await Promise.all([
    getThrough(page, `pets/${pet.id}`, () => button(card, 'Add Visit').click()),
    responseFor(page, 'GET', ownerPath(pet.ownerId)).then(response => {
      expect.soft(response.status(), 'Browser Visit Owner read').toBe(200);
    }),
  ]);
  await expect(page).toHaveURL(new RegExp(`/petclinic/pets/${pet.id}/visits/add$`));
  await expect(heading(page, 'New Visit')).toBeVisible();
  await expect(page.locator('app-visit-add table tbody tr').first().getByRole('cell'))
    .toHaveText([pet.name, pet.birthDate, pet.type.name, ownerName]);
  await expect(heading(page, 'Previous Visits')).toBeVisible();
}

export async function history(list: Locator, visits: Visit[]) {
  const rows = list.locator('tbody tr');
  await expect(rows).toHaveCount(visits.length);
  if (visits.length === 0) await expect(list.getByText('No visits yet.', { exact: true })).toBeVisible();
  for (const visit of visits) {
    const row = rows.filter({ has: list.page().getByRole('cell', { name: visit.description, exact: true }) });
    await expect(row.getByRole('cell', { name: visit.date, exact: true })).toBeVisible();
  }
}

export const visitHistory = (page: Page) => page.locator('app-visit-add app-visit-list');
