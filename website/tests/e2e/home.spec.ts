import { expect, test, type Page } from '@playwright/test';

const headings = [
  'I build intelligent systems that solve real-world problems.',
  /I’m an engineer who works/,
  'IndyLaw',
  'Platform engineering at FlexiLoans',
  'AI engineering at Moneycontrol',
  'From Canberra to Mumbai',
  'How it connects',
  'Engineering notes',
  'Beyond engineering',
  'Tell me what you’re trying to build.',
];
const sectionIds = ['top', 'about', 'work', 'journey', 'expertise', 'notes', 'beyond', 'contact'];

const box = async (page: Page, selector: string) => (await page.locator(selector).boundingBox())!;

/** Safari reaches links with Option+Tab; a plain Tab skips them unless the user changes a setting. */
let tab = 'Tab';
test.beforeEach(({ browserName }) => {
  tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('renders every section, heading and link', async ({ page }) => {
    await page.goto('/');
    for (const id of sectionIds) await expect(page.locator(`#${id}`)).toHaveCount(1);
    for (const name of headings) await expect(page.getByRole('heading', { name })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read the case study', exact: true })).toHaveAttribute(
      'href',
      '/work/indylaw',
    );
    await expect(page.getByRole('link', { name: 'See the drafts' })).toHaveAttribute('href', '/notes');
    await expect(page.getByRole('link', { name: 'Explore my work' })).toHaveAttribute('href', '#work');
  });

  test('opens a timeline role with the native disclosure', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Make complex financial information easier to discover and understand.')).toBeVisible();
    await page.locator('summary', { hasText: 'FlexiLoans' }).click();
    await expect(
      page.getByText('Modernise cloud infrastructure while bringing cost, recovery time and delivery friction down.'),
    ).toBeVisible();
    await expect(page.getByText('Make complex financial information easier to discover and understand.')).toBeHidden();
  });
});

test('offers a skip link as the first stop', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press(tab);
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});

test('marks the current section and fills the progress line while scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await page.locator('#journey').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(nav.getByRole('link', { name: 'Journey' })).toHaveAttribute('aria-current', 'location');
  await expect(nav.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current', 'location');
  await expect
    .poll(() => page.getByTestId('progress').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a))
    .toBeGreaterThan(0.2);
});

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('keeps closed links unreachable, opens, and closes on selection', async ({ page }) => {
    await page.goto('/');
    const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Journey' });
    await expect(link).toBeHidden();
    await page.getByRole('button', { name: 'Menu' }).click();
    await link.click();
    await expect(link).toBeHidden();
    await expect(page).toHaveURL(/#journey$/);
  });

  test('closes on Escape and returns focus to the button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press(tab);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
    await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  });
});

for (const width of [390, 768, 901, 1024, 1199]) {
  test(`stacks the hero model under the actions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const actions = await box(page, '#top [data-hero-copy]');
    const model = await box(page, '#top [data-hero-model]');
    expect(model.y).toBeGreaterThanOrEqual(actions.y + actions.height - 1);
  });
}

for (const width of [1200, 1280, 1440]) {
  test(`puts the hero model beside the statement at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const copy = await box(page, '#top [data-hero-copy]');
    const model = await box(page, '#top [data-hero-model]');
    expect(model.x).toBeGreaterThan(width * 0.4);
    expect(model.y).toBeLessThan(copy.y);
  });
}
