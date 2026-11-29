import { expect, type Page } from '@playwright/test';
import {
  button, cat, dog, enterDate, evidence, fullName, getThrough, heading, history, ids, openAddPet,
  openOwner, openVisit, ownerPath, ownerReady, petCard, petPath, readOnly, savePet, test, visitHistory,
} from './member-c-fixtures';

const owner = 'George Franklin';
const ownersUrl = '/petclinic/owners';
const missing = 999999;
const seedLinks = [
  'George Franklin', 'Betty Davis', 'Eduardo Rodriquez', 'Harold Davis', 'Peter McTavish',
  'Jean Coleman', 'Jeff Black', 'Maria Escobito', 'David Schroeder', 'Carlos Estaban',
];
const links = (page: Page) => page.locator('#ownersTable .ownerFullName a');
const ownerLinks = (page: Page, names: string[]) =>
  expect(links(page)).toHaveText(names);

async function showOwners(page: Page) {
  await getThrough(page, 'owners', () => page.goto(ownersUrl));
  await expect(heading(page, 'Owners')).toBeVisible();
  await ownerLinks(page, seedLinks);
}

async function search(page: Page, prefix: string, status = 200) {
  await page.getByLabel('Last name').fill(prefix);
  const endpoint = prefix ? 'owners?lastName=' + encodeURIComponent(prefix) : 'owners';
  await getThrough(page, endpoint, () => button(page, 'Find Owner').click(), status);
}

async function selectOwner(page: Page, id: number, name: string) {
  const link = page.getByRole('link', { name, exact: true });
  await expect(link).toHaveAttribute('href', ownersUrl + '/' + id);
  await getThrough(page, ownerPath(id), () => link.click());
  await ownerReady(page, id, name);
}

async function assertMissing(page: Page, landmark: string) {
  await expect(heading(page, landmark)).toBeVisible();
  const error = page.locator('.alert-danger');
  await expect(error).toBeVisible();
  await expect(error).toContainText('404');
  await expect(error).not.toContainText(/Exception|org\.springframework/);
}

async function backToOwner(page: Page) {
  await getThrough(page, ownerPath(1), () => button(page, 'Back').click());
  await ownerReady(page, 1, owner);
}

async function blankVisit(page: Page) {
  await expect(page.locator('#date')).toHaveValue('');
  await expect(page.locator('#description')).toHaveValue('');
  await expect(button(page, 'Add Visit')).toBeDisabled();
}

test('UC-5 main: find the Owner by surname prefix and verify the Pet', async ({ page, clinic }, info) => {
  const seed = await clinic.snapshot(1, [1]);
  expect(fullName(seed.owner)).toBe(owner);
  expect(seed.pets).toMatchObject([{ id: 1, name: 'Leo', birthDate: '2010-09-07', type: cat, visits: [] }]);
  await readOnly(page, info, () => clinic.snapshot(1, [1]), async () => {
    await showOwners(page);
    await search(page, 'Frank');
    await ownerLinks(page, [owner]);
    await selectOwner(page, 1, owner);
    await petCard(page, seed.pets[0]);
    await openAddPet(page, 1, owner);
  });
});

test('UC-5 A1: distinguish two Owners with the same surname', async ({ page, clinic }, info) => {
  const snapshot = () => Promise.all([clinic.snapshot(2, [2]), clinic.snapshot(4, [5])]);
  const [betty, harold] = await snapshot();
  expect([fullName(betty.owner), fullName(harold.owner)]).toEqual(['Betty Davis', 'Harold Davis']);
  expect([betty.pets[0].name, harold.pets[0].name]).toEqual(['Basil', 'Iggy']);
  expect(ids(betty.owner.pets)).not.toContain(5);
  expect(ids(harold.owner.pets)).not.toContain(2);
  await readOnly(page, info, snapshot, async () => {
    await showOwners(page);
    await search(page, 'Dav');
    await ownerLinks(page, ['Betty Davis', 'Harold Davis']);
    await expect(links(page)).toHaveCount(2);
    await expect(page.getByRole('link', { name: 'Betty Davis', exact: true })).toHaveAttribute('href', ownersUrl + '/2');
    await selectOwner(page, 4, 'Harold Davis');
    await petCard(page, harold.pets[0]);
    await expect(page.getByText('Betty Davis', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Basil', { exact: true })).toHaveCount(0);
  });
});

test('UC-5 A2: clear the Owner filter and verify a different household', async ({ page, clinic }, info) => {
  const snapshot = async () => ({ ownerIds: ids(await clinic.owners()), jean: await clinic.snapshot(6, [7, 8]) });
  const seed = await snapshot();
  expect(seed.ownerIds).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  expect(fullName(seed.jean.owner)).toBe('Jean Coleman');
  expect(seed.jean.pets.map(pet => pet.name)).toEqual(['Samantha', 'Max']);
  await readOnly(page, info, snapshot, async () => {
    await showOwners(page);
    await search(page, 'Frank');
    await ownerLinks(page, [owner]);
    await search(page, '');
    await ownerLinks(page, seedLinks);
    await selectOwner(page, 6, 'Jean Coleman');
    await expect(page.locator('app-pet-list')).toHaveCount(2);
    for (const pet of seed.jean.pets) await petCard(page, pet);
  });
});

test('UC-5 E1: show no matches without retaining the prior result', async ({ page, clinic }, info) => {
  const prefix = 'ZzNoOwner';
  await readOnly(page, info, async () => {
    await clinic.get('owners?lastName=' + prefix, 404);
    return { missingPrefixStatus: 404, ownerIds: ids(await clinic.owners()), george: await clinic.snapshot(1, [1]) };
  }, async () => {
    await showOwners(page);
    await search(page, 'Frank');
    await ownerLinks(page, [owner]);
    await search(page, prefix, 404);
    await expect(page.getByText(`No owners with LastName starting with "${prefix}"`, { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: owner, exact: true })).toHaveCount(0);
    await expect(page.locator('#ownersTable')).toHaveCount(0);
  });
});

test('UC-5 E2: reject a stale Owner bookmark and return to Owners', async ({ page, clinic }, info) => {
  await readOnly(page, info, async () => {
    await clinic.get(ownerPath(missing), 404);
    return { missingOwnerStatus: 404, ownerIds: ids(await clinic.owners()), george: await clinic.snapshot(1, [1]) };
  }, async () => {
    await getThrough(page, ownerPath(missing), () => page.goto(ownersUrl + '/' + missing), 404);
    await assertMissing(page, 'Owner Information');
    await expect(page.locator('strong.ownerFullName')).toHaveText('');
    await expect(page.locator('app-pet-list')).toHaveCount(0);
    await getThrough(page, 'owners', () => button(page, 'Back').click());
    await expect(page).toHaveURL(new RegExp(ownersUrl + '$'));
    await expect(heading(page, 'Owners')).toBeVisible();
    await ownerLinks(page, seedLinks);
  });
});

test('UC-6 main: verify W1 Pet identity and prior Visit in a fresh context', async ({ browser, httpCredentials, page, clinic }, info) => {
  const input = { name: 'C6M-' + clinic.token, birthDate: clinic.date(-30), type: dog };
  const before = await clinic.snapshot(1, [1]);
  await evidence(info, 'w1-before', before);
  const setup = await browser.newContext({ baseURL: 'http://localhost:4200', httpCredentials });
  const w1 = await setup.newPage();
  const pet = await test.step('Create the selected Pet through W1', async () => {
    try {
      await openOwner(w1, 1, owner);
      await openAddPet(w1, 1, owner);
      await w1.locator('#name').fill(input.name);
      await enterDate(w1.locator('#birthDate'), input.birthDate);
      await w1.locator('#typeId').selectOption({ label: dog.name });
      return await savePet(w1, info, clinic, input);
    } finally {
      await setup.close();
    }
  });
  expect(ids((await clinic.snapshot(1, [pet.id])).owner.pets)).toEqual([...ids(before.owner.pets), pet.id]);
  const target = await clinic.priorVisit(pet, clinic.date(-7), 'C6M prior ' + clinic.token);
  await readOnly(page, info, () => clinic.snapshot(1, [target.id]), async () => {
    await openOwner(page, 1, owner);
    await openVisit(page, target, owner);
    await history(visitHistory(page), target.visits);
    await blankVisit(page);
  });
});

test('UC-6 A1: distinguish same-named Pets by identity and Visit history', async ({ page, clinic }, info) => {
  const name = 'C6Twin-' + clinic.token;
  const catPet = await clinic.priorVisit(
    await clinic.createPet({ name, birthDate: clinic.date(-31), type: cat }),
    clinic.date(-4), 'C6A1 cat ' + clinic.token,
  );
  const dogPet = await clinic.priorVisit(
    await clinic.createPet({ name, birthDate: clinic.date(-32), type: dog }),
    clinic.date(-3), 'C6A1 dog ' + clinic.token,
  );
  expect(catPet.id).not.toBe(dogPet.id);
  expect(catPet.visits[0].id).not.toBe(dogPet.visits[0].id);
  const snapshot = () => clinic.snapshot(1, [catPet.id, dogPet.id]);
  const baseline = await snapshot();
  await readOnly(page, info, snapshot, async () => {
    await openOwner(page, 1, owner);
    await openVisit(page, dogPet, owner);
    await history(visitHistory(page), dogPet.visits);
    expect(await snapshot()).toEqual(baseline);
    await backToOwner(page);
    await openVisit(page, catPet, owner);
    await history(visitHistory(page), catPet.visits);
  });
});

test('UC-6 A2: abandon an unsubmitted Visit draft on a Pet with no history', async ({ page, clinic }, info) => {
  const pet = await clinic.createPet({ name: 'C6A2-' + clinic.token, birthDate: clinic.date(-30), type: cat });
  await readOnly(page, info, () => clinic.snapshot(1, [pet.id]), async () => {
    await openOwner(page, 1, owner);
    await openVisit(page, pet, owner);
    await history(visitHistory(page), []);
    await enterDate(page.locator('#date'), clinic.date());
    await page.locator('#description').fill('C6A2 draft ' + clinic.token);
    await expect(button(page, 'Add Visit')).toBeEnabled();
    await backToOwner(page);
    await openVisit(page, pet, owner);
    await history(visitHistory(page), []);
    await blankVisit(page);
  });
});

test('UC-6 E1: show a missing Pet on a stale New Visit bookmark', async ({ page, clinic }, info) => {
  const pet = await clinic.priorVisit(
    await clinic.createPet({ name: 'C6E1-' + clinic.token, birthDate: clinic.date(-30), type: cat }),
    clinic.date(-5), 'C6E1 prior ' + clinic.token,
  );
  await readOnly(page, info, async () => {
    await clinic.get('pets/' + missing, 404);
    await clinic.get(petPath(1, missing), 404);
    return { missingPetStatuses: [404, 404], control: await clinic.snapshot(1, [pet.id]) };
  }, async () => {
    await getThrough(page, 'pets/' + missing, () => page.goto(`/petclinic/pets/${missing}/visits/add`), 404);
    await assertMissing(page, 'New Visit');
    await expect(page.locator('app-visit-add table tbody tr').first().getByRole('cell')).toHaveText(['', '', '', '']);
    await expect(visitHistory(page).locator('tbody tr')).toHaveCount(0);
    await openOwner(page, 1, owner);
    await history((await petCard(page, pet)).locator('app-visit-list'), pet.visits);
  });
});

test('UC-6 E2: reject a missing Visit date and preserve existing history', async ({ page, clinic }, info) => {
  const pet = await clinic.priorVisit(
    await clinic.createPet({ name: 'C6E2-' + clinic.token, birthDate: clinic.date(-30), type: dog }),
    clinic.date(-5), 'C6E2 prior ' + clinic.token,
  );
  await readOnly(page, info, () => clinic.snapshot(1, [pet.id]), async () => {
    await openOwner(page, 1, owner);
    await openVisit(page, pet, owner);
    await history(visitHistory(page), pet.visits);
    const date = page.locator('#date');
    await enterDate(date, clinic.date());
    await page.locator('#description').fill('C6E2 draft ' + clinic.token);
    await expect(button(page, 'Add Visit')).toBeEnabled();
    await date.clear();
    await date.press('Tab');
    await expect(page.getByText('Date is required', { exact: true })).toBeVisible();
    await expect(button(page, 'Add Visit')).toBeDisabled();
    await history(visitHistory(page), pet.visits);
    await backToOwner(page);
    await history((await petCard(page, pet)).locator('app-visit-list'), pet.visits);
  });
});
