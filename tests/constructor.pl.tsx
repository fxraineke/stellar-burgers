import { expect, test } from '@playwright/test';

import { mockApi, mockAuth } from './mock-api';

const bun = 'Краторная булка N-200i';
const filling = 'Биокотлета из марсианской Магнолии';

test.describe('Конструктор бургера', () => {
  test('добавляет булку и начинку в конструктор', async ({ page }) => {
    await mockApi(page);
    await page.goto('/');

    const card = page.getByRole('listitem').filter({
      has: page.getByRole('link', { name: bun }),
    });
    await card.getByRole('button', { name: 'Добавить' }).click();

    const constructor = page.locator('section').filter({
      has: page.getByRole('button', { name: 'Оформить заказ' }),
    });
    await expect(constructor.getByText(bun, { exact: false }).first()).toBeVisible();

    const fillingCard = page.getByRole('listitem').filter({
      has: page.getByRole('link', { name: filling }),
    });
    await fillingCard.getByRole('button', { name: 'Добавить' }).click();
    await expect(constructor.getByText(filling)).toBeVisible();
  });

  test('открывает детали ингредиента и закрывает окно по крестику', async ({ page }) => {
    await mockApi(page);
    await page.goto('/');

    await page.getByRole('link', { name: filling }).click();
    const modal = page.getByTestId('modal');
    await expect(modal).toBeVisible();
    await expect(modal.getByRole('heading', { name: 'Детали ингредиента' })).toBeVisible();
    await expect(modal.getByRole('heading', { name: filling })).toBeVisible();

    await modal.getByRole('button', { name: 'Закрыть' }).click();
    await expect(modal).toBeHidden();
  });

  test('открывает детали ингредиента и закрывает окно по клику на оверлей', async ({ page }) => {
    await mockApi(page);
    await page.goto('/');

    await page.getByRole('link', { name: filling }).click();
    const modal = page.getByTestId('modal');
    await expect(modal.getByRole('heading', { name: 'Детали ингредиента' })).toBeVisible();

    await page.getByTestId('modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(modal).toBeHidden();
  });

  test('оформляет заказ и очищает конструктор', async ({ page, context }) => {
    await mockApi(page);
    await mockAuth(page, context);
    await page.goto('/');

    for (const name of [bun, filling]) {
      const card = page.getByRole('listitem').filter({
        has: page.getByRole('link', { name }),
      });
      await card.getByRole('button', { name: 'Добавить' }).click();
    }

    await page.getByRole('button', { name: 'Оформить заказ' }).click();
    const modal = page.getByTestId('modal');
    await expect(modal.getByRole('heading', { name: '106028' })).toBeVisible();

    const constructor = page.locator('section').filter({
      has: page.getByRole('button', { name: 'Оформить заказ' }),
    });
    await expect(constructor.getByText('Выберите булки').first()).toBeVisible();
    await expect(constructor.getByText('Выберите начинку')).toBeVisible();

    await modal.getByRole('button', { name: 'Закрыть' }).click();
    await expect(modal).toBeHidden();
  });
});
