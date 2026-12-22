import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  {
    path: '/work/indylaw',
    headings: [
      'IndyLaw',
      'Seven tools, one argument',
      'My role',
      'From question to citation',
      'Two ways to be relevant',
      'Hard parts, and what they cost',
      'Where it stands',
      'What I learned',
    ],
  },
  {
    path: '/notes',
    headings: [
      'Engineering notes',
      'Building a Legal RAG System Across Millions of Document Chunks',
      'From Engineer to Technical Founder: Lessons from Building IndyLaw',
      'Working on something similar? Compare notes with me.',
    ],
  },
];

for (const { path, headings } of pages) {
  test.describe(path, () => {
    test.describe('without JavaScript', () => {
      test.use({ javaScriptEnabled: false });

      test('renders its headings and a way home', async ({ page }) => {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        for (const name of headings) await expect(page.getByRole('heading', { name }).first()).toBeVisible();
        await expect(page.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute('href', '/');
      });
    });

    test('loads without console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });

    for (const width of [320, 390, 768, 1024, 1280, 1440]) {
      test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(
          0,
        );
      });
    }

    test('has no automatically detectable WCAG A or AA violations', async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations).toEqual([]);
    });
  });
}

test('goes from the homepage to the case study and back with the browser', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Read the case study', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/indylaw$/);
  await expect(page.getByRole('heading', { level: 1, name: 'IndyLaw' })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/work\/indylaw$/);
});

test('marks the case study section being read', async ({ page }) => {
  await page.goto('/work/indylaw');
  await page.locator('#retrieval').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(
    page.getByRole('navigation', { name: 'Case study' }).getByRole('link', { name: 'Retrieval' }),
  ).toHaveAttribute('aria-current', 'location');
});

test('links "Next project" to the project it names', async ({ page }) => {
  await page.goto('/work/indylaw');
  await page.getByRole('link', { name: 'Modernising cloud infrastructure at scale' }).click();
  await expect(page).toHaveURL(/\/work\/flexiloans$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Modernising cloud infrastructure at scale' }),
  ).toBeVisible();
});

test('states the architecture connections in text', async ({ page }) => {
  await page.goto('/work/indylaw');
  const connections = page.getByRole('list', { name: 'Connections' }).getByRole('listitem');
  await expect(connections.filter({ hasText: 'Workspace to LLM orchestration' })).toHaveCount(1);
});

test('keeps the focus ring inside the scrolling bar', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/notes');
  const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' });
  await link.focus();
  await page.keyboard.press(tab);
  await page.keyboard.press(`Shift+${tab}`);
  await expect(link).toHaveCSS('outline-offset', '-2px');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('does not announce the menu as collapsed', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('[popovertarget="site-menu"]');
    await button.click();
    await expect(page.locator('#site-menu')).toBeVisible();
    await expect(button).not.toHaveAttribute('aria-expanded', 'false');
  });
});
