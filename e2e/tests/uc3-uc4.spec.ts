import { test, expect, Page, request } from '@playwright/test';
import { randomUUID } from 'node:crypto';

const owner = '/petclinic/api/owners/1';
const iso = (days = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
};
const api = (username: 'admin' | 'vet') => request.newContext({
  baseURL: 'http://localhost:4200',
  httpCredentials: { username, password: 'admin' },
});

async function withAdmin<T>(action: (context: Awaited<ReturnType<typeof api>>) => Promise<T>) {
  const context = await api('admin');
  try {
    return await action(context);
  } finally {
    await context.dispose();
  }
}

async function createPet() {
  return withAdmin(async context => {
    const response = await context.post(owner + '/pets', {
      data: { name: 'PW-' + randomUUID().slice(0, 8), birthDate: iso(-30), type: { id: 1, name: 'cat' } },
    });
    expect(response.status()).toBe(201);
    return response.json();
  });
}

async function readPet(id: number) {
  return withAdmin(async context => {
    const details = await context.get(owner);
    const nested = await context.get(owner + '/pets/' + id);
    expect(details.status()).toBe(200);
    expect(nested.status()).toBe(200);
    const pet = await nested.json();
    const ownerPet = (await details.json()).pets.find((item: { id: number }) => item.id === id);
    const normalize = (record: typeof pet) => ({
      ...record,
      visits: [...record.visits].sort((a: { id: number }, b: { id: number }) => a.id - b.id),
    });
    expect(normalize(ownerPet)).toEqual(normalize(pet));
    return normalize(pet);
  });
}

async function ownerAction(page: Page, petName: string, action: 'Edit Pet' | 'Add Visit') {
  await page.goto('/petclinic/owners');
  await page.getByRole('button', { name: 'Find Owner' }).click();
  await page.getByRole('link', { name: 'George Franklin' }).click();
  await expect(page).toHaveURL(/\/owners\/1$/);
  await page.locator(`xpath=//td[normalize-space()="${petName}"]/ancestor::table/following::button[normalize-space()="${action}"][1]`).click();
}

async function inputDate(page: Page, selector: string, value: string) {
  await page.locator(selector).fill(value.replaceAll('-', '/'));
  await page.locator(selector).press('Tab');
}

test.describe('UC-3 Edit a pet and UC-4 Manage visit history', () => {
  test.use({ httpCredentials: { username: 'admin', password: 'admin' } });

  for (const flow of [
    { name: 'main: update details', days: -10, corrected: false, boundary: false },
    { name: 'A1: today and a 30-character name', days: 0, corrected: false, boundary: true },
    { name: 'A2: correct a rejected date', days: -5, corrected: true, boundary: false },
    { name: 'E1: reject a future date', days: 1, corrected: false, boundary: false },
  ]) {
    test('UC-3 ' + flow.name, async ({ page }) => {
      const pet = await createPet();
      await ownerAction(page, pet.name, 'Edit Pet');
      await expect(page.locator('#name')).toHaveValue(pet.name);
      const name = flow.boundary ? (pet.name + '-').padEnd(30, 'x') : pet.name + '-edited';
      await page.locator('#name').fill(name);
      await page.locator('#typeId').selectOption({ label: 'dog' });
      const save = page.getByRole('button', { name: /Save Pet|Update Pet/ });
      await inputDate(page, '#birthDate', iso(flow.corrected ? 1 : flow.days));
      if (flow.corrected || flow.days > 0) {
        await expect(page.getByText('Birth date cannot be in the future')).toBeVisible();
        await expect(save).toBeDisabled();
        expect(await readPet(pet.id)).toEqual(pet);
        if (!flow.corrected) return;
        await inputDate(page, '#birthDate', iso(flow.days));
      }
      await save.click();
      await expect(page).toHaveURL(/\/owners\/1$/);
      await expect(page.getByText(name, { exact: true })).toBeVisible();
      expect(await readPet(pet.id)).toMatchObject({ name, birthDate: iso(flow.days), type: { name: 'dog' } });
    });
  }

  test('UC-3 E2: vet cannot update details', async () => {
    const pet = await createPet();
    const vet = await api('vet');
    try {
      const response = await vet.put(owner + '/pets/' + pet.id, {
        data: { name: pet.name + '-vet', birthDate: pet.birthDate, type: pet.type },
      });
      expect(response.status()).toBe(403);
      expect(await response.text()).not.toContain('Exception');
      expect(await readPet(pet.id)).toEqual(pet);
    } finally {
      await vet.dispose();
    }
  });

  async function addVisit(page: Page, pet: { id: number; name: string }, description: string) {
    await ownerAction(page, pet.name, 'Add Visit');
    await expect(page.getByRole('cell', { name: pet.name, exact: true })).toBeVisible();
    await inputDate(page, '#date', iso());
    await page.locator('#description').fill(description);
    const submit = page.getByRole('button', { name: 'Add Visit' });
    if (!description) {
      await expect(submit).toBeDisabled();
      expect((await readPet(pet.id)).visits).toHaveLength(0);
      return;
    }
    await submit.click();
    await expect(page).toHaveURL(/\/owners\/1$/);
    await expect(page.getByText(description, { exact: true })).toBeVisible();
    expect((await readPet(pet.id)).visits).toContainEqual(expect.objectContaining({ description, date: iso() }));
  }

  test('UC-4 main: book and display two visits', async ({ page }) => {
    const pet = await createPet();
    await addVisit(page, pet, pet.name + ' checkup');
    await addVisit(page, pet, pet.name + ' follow-up');
    expect((await readPet(pet.id)).visits).toHaveLength(2);
  });

  for (const method of ['put', 'delete'] as const) {
    test('UC-4 ' + (method === 'put' ? 'A1: edit a visit' : 'A2: delete a visit'), async ({ page }) => {
      const pet = await createPet();
      const original = pet.name + ' checkup';
      const revised = pet.name + ' revised';
      await addVisit(page, pet, original);
      const visit = (await readPet(pet.id)).visits[0];
      await withAdmin(async context => {
        const response = method === 'put'
          ? await context.put('/petclinic/api/visits/' + visit.id, { data: { description: revised, date: iso(1) } })
          : await context.delete('/petclinic/api/visits/' + visit.id);
        expect(response.status()).toBe(204);
      });
      await page.reload();
      if (method === 'put') {
        await expect(page.getByText(revised, { exact: true })).toBeVisible();
        expect((await readPet(pet.id)).visits).toMatchObject([{ id: visit.id, description: revised, date: iso(1) }]);
      } else {
        await expect(page.getByText(pet.name, { exact: true })).toBeVisible();
        await expect(page.getByText(original, { exact: true })).toHaveCount(0);
        expect((await readPet(pet.id)).visits).toHaveLength(0);
      }
    });
  }

  test('UC-4 E1: blank description blocks submission', async ({ page }) => {
    await addVisit(page, await createPet(), '');
  });

  test('UC-4 E2: vet cannot book a visit', async () => {
    const pet = await createPet();
    const vet = await api('vet');
    try {
      const response = await vet.post(owner + '/pets/' + pet.id + '/visits', {
        data: { date: iso(), description: pet.name + ' vet visit' },
      });
      expect(response.status()).toBe(403);
      expect(await response.text()).not.toContain('Exception');
      expect(await readPet(pet.id)).toEqual(pet);
    } finally {
      await vet.dispose();
    }
  });
});
