import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('loads without console or hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Pause motion' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('starts the hero drawing', async ({ page }) => {
  await page.goto('/');
  // The renderer resizes the backing store from the 300px default on its first draw.
  await expect(page.getByRole('img', { name: /three layers/ })).not.toHaveAttribute('width', /^(300)?$/);
  await expect(page.getByRole('img', { name: /three layers/ })).toHaveAttribute('width', /\d+/);
});

for (const width of [320, 390, 768, 901, 1024, 1280, 1440, 1920]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

test.describe('reduced motion before JavaScript runs', () => {
  test.use({ javaScriptEnabled: false, contextOptions: { reducedMotion: 'reduce' } });

  test('does not show a pause control', async ({ page }) => {
    await page.goto('/');
    const pause = page.locator('button', { hasText: 'Pause motion' });
    await expect(pause).toHaveCount(1);
    await expect(pause).toBeHidden();
  });
});

test('has no automatically detectable WCAG A or AA violations', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations).toEqual([]);
});
