import { expect, type Locator } from '@playwright/test';
import {
  button, cat, dog, enterDate, evidence, history, ids, openAddPet, openOwner, openVisit,
  ownerReady, petCard, petPath, readOnly, responseFor, savePet, test, visitHistory,
} from './member-c-fixtures';

const owner = 'George Franklin';

test('USAB-W1: correct the rejected birth date and confirm Add Pet', async ({ page, clinic }, info) => {
  const input = { name: 'C4W1-' + clinic.token, birthDate: clinic.date(-30), type: cat };
  const snapshot = () => clinic.snapshot(1, [1]);
  const baseline = await snapshot();
  expect(baseline.owner.pets.some(pet => pet.name === input.name)).toBe(false);

  await openOwner(page, 1, owner);
  await openAddPet(page, 1, owner);
  await page.locator('#name').fill(input.name);
  await page.locator('#typeId').selectOption({ label: cat.name });
  const date = page.locator('#birthDate');
  const submit = button(page, 'Save Pet');
  const feedback = page.getByText('Birth date cannot be in the future', { exact: true });

  await test.step('Reject a future birth date and verify no Pet was created', async () => {
    await readOnly(page, info, snapshot, async () => {
      const rejected = clinic.date(1);
      await enterDate(date, rejected);
      await expect(feedback).toBeVisible();
      await expect(submit).toBeDisabled();
      await date.press('Enter');
      await expect(feedback).toBeVisible();
      await expect(submit).toBeDisabled();
      await expect(page).toHaveURL(/\/petclinic\/owners\/1\/pets\/add$/);
      await evidence(info, 'future-date-feedback', { enteredDate: rejected, message: (await feedback.innerText()).trim(), submitDisabled: await submit.isDisabled() });
    });
  });

  await test.step('Correct the birth date and confirm the Pet under George Franklin', async () => {
    await enterDate(date, input.birthDate);
    await expect(feedback).toBeHidden();
    await expect(submit).toBeEnabled();
    const pet = await savePet(page, info, clinic, input);
    const { owner: after } = await clinic.snapshot(1, [pet.id]);
    expect(ids(after.pets)).toEqual([...ids(baseline.owner.pets), pet.id]);
  });
});

test('USAB-W2: book a Visit using real keyboard focus and submission', async ({ page, clinic }, info) => {
  const input = { name: 'C4W2-' + clinic.token, birthDate: clinic.date(-30), type: dog };
  const pet = await test.step('Create and verify this task’s W1 Pet', async () => {
    await openOwner(page, 1, owner);
    await openAddPet(page, 1, owner);
    await page.locator('#name').fill(input.name);
    await enterDate(page.locator('#birthDate'), input.birthDate);
    await page.locator('#typeId').selectOption({ label: dog.name });
    return savePet(page, info, clinic, input);
  });
  const snapshot = () => clinic.snapshot(1, [pet.id]);
  const before = await snapshot();
  await evidence(info, 'w2-state-before', before);
  await openVisit(page, pet, owner);
  await history(visitHistory(page), []);

  const date = clinic.date();
  const description = 'C4 keyboard ' + clinic.token;
  const form = page.locator('#visit');
  const dateField = form.getByLabel('Date', { exact: true });
  const descriptionField = form.getByLabel('Description', { exact: true });
  const submit = button(form, 'Add Visit');
  const focusTrace: { key: string; expected: string; observed: string }[] = [];
  async function recordFocus(key: string, expected: string, target: Locator) {
    const observed = await page.evaluate(() => {
      const active = document.activeElement;
      return active?.id || active?.getAttribute('aria-label') || active?.textContent?.trim() || '';
    });
    focusTrace.push({ key, expected, observed });
    await expect(target).toBeFocused();
  }
  async function tab(expected: string, target: Locator) {
    await page.keyboard.press('Tab');
    await recordFocus('Tab', expected, target);
  }

  try {
    await test.step('Tab from Specialties through Date, calendar, Description, Back and Add Visit', async () => {
      await expect(dateField).toHaveValue('');
      await expect(descriptionField).toHaveValue('');
      await expect(submit).toBeDisabled();
      const start = page.getByRole('link', { name: 'Specialties', exact: true });
      await start.focus();
      await recordFocus('initial', 'Specialties', start);
      await tab('Date', dateField);
      await page.keyboard.type(date.replaceAll('-', '/'));
      await tab('Open calendar', button(form, 'Open calendar'));
      await tab('Description', descriptionField);
      await page.keyboard.type(description);
      await expect(descriptionField).toHaveValue(description);
      await expect(submit).toBeEnabled();
      await tab('Back', button(form, 'Back'));
      await tab('Add Visit', submit);
    });
    await test.step('Submit with Enter and confirm the Visit in the selected Pet card', async () => {
      const [response] = await Promise.all([
        responseFor(page, 'POST', petPath(1, pet.id) + '/visits'),
        page.keyboard.press('Enter'),
      ]);
      const visit = await response.json();
      await evidence(info, 'w2-response', { key: 'Enter', status: response.status(), visit });
      expect.soft(response.status()).toBe(201);
      expect(visit.id).toBeGreaterThan(0);
      await ownerReady(page, 1, owner);
      await history((await petCard(page, pet)).locator('app-visit-list'), [{ id: visit.id, date, description }]);
      const after = await snapshot();
      expect(ids(after.owner.pets)).toEqual(ids(before.owner.pets));
      expect(after.pets[0].visits).toMatchObject([{ id: visit.id, date, description }]);
    });
  } finally {
    await evidence(info, 'keyboard-focus-sequence', focusTrace);
    await evidence(info, 'w2-state-after', await snapshot());
  }
});
