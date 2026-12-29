import { expect, test } from '@playwright/test';

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/products');

  const card = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Portal Gun' }),
  });

  const addButton = card.getByRole('button', {
    name: 'Add to cart',
  });

  await addButton.click();

  await expect(card.getByLabel('In cart')).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Portal Gun' })).toBeVisible();

  await page.goto('/cart');

  await expect(page.getByRole('heading', { name: 'Portal Gun' })).toBeVisible();
});

test('change product quantity', async ({ page }) => {
  await page.goto('/products');

  const card = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Portal Gun' }),
  });

  const addButton = card.getByRole('button', {
    name: 'Add to cart',
  });

  await addButton.click();

  await page.goto('/cart');

  const cartCard = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Portal Gun' }),
  });

  const increaseButton = cartCard.getByRole('button', {
    name: 'Increase quantity',
  });

  await expect(cartCard.getByText('Quantity: 1')).toBeVisible();

  await increaseButton.click();

  await expect(cartCard.getByText('Quantity: 2')).toBeVisible();
});

test('persists cart across navigation and reload', async ({ page }) => {
  await page.goto('/products');

  const productCard = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Portal Gun' }),
  });

  await productCard.getByRole('button', { name: 'Add to cart' }).click();

  await page.getByRole('link', { name: /cart/iu }).click();

  const cartCard = page.getByRole('article', { name: 'Portal Gun' });

  await expect(cartCard.getByText('Quantity: 1')).toBeVisible();

  await page.getByRole('link', { name: 'Products' }).click();

  await expect(productCard.getByLabel('In cart')).toBeVisible();

  await page.getByRole('link', { name: /cart/iu }).click();

  await expect(cartCard.getByText('Quantity: 1')).toBeVisible();

  await page.reload();

  await expect(cartCard.getByText('Quantity: 1')).toBeVisible();
});

test('toggles theme across the application', async ({ page }) => {
  await page.goto('/products');

  const themeButton = page.getByRole('button', {
    name: /theme/iu,
  });

  const html = page.locator('html');

  await expect(html).toHaveAttribute('data-theme', 'light');

  await themeButton.click();

  await expect(html).toHaveAttribute('data-theme', 'dark');

  await themeButton.click();

  await expect(html).toHaveAttribute('data-theme', 'light');
});
