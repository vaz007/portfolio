import { expect, test } from '@playwright/test';
import { work } from '../../content/cases';
import { evidence } from '../../content/evidence';
import { withheld } from '../withheld';

const routes = [
  '/',
  '/work',
  '/work/indylaw',
  '/work/flexiloans',
  '/work/moneycontrol',
  '/work/datafree',
  '/work/adapt',
  '/notes',
];

for (const route of routes) {
  test(`${route} is complete: no placeholders, withheld names or dead internal links`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('.ph')).toHaveCount(0);
    expect(await page.content()).not.toMatch(withheld);

    const hrefs = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
    for (const href of new Set(hrefs)) {
      const url = new URL(href);
      const target = await request.get(url.pathname);
      expect(target.status(), href).toBe(200);
      if (url.hash) expect(await target.text(), href).toContain(`id="${url.hash.slice(1)}"`);
    }
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('publishes the confirmed contact links and search metadata', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Ankur Vazirani — AI Engineering Leader & Technical Founder');
  await expect(page.locator('#contact a[href="mailto:ankurvazirani05@gmail.com"]')).toBeVisible();
  await expect(page.locator('#contact a[href="https://www.linkedin.com/in/ankur-vazirani/"]')).toBeVisible();
  await expect(page.locator('#contact').getByRole('link', { name: 'Book a call' })).toHaveAttribute(
    'href',
    'https://calendly.com/ankurvazirani05/30min',
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person).toMatchObject({ '@type': 'Person', name: 'Ankur Vijay Vazirani' });
  expect(person.sameAs).toEqual(['https://www.linkedin.com/in/ankur-vazirani/']);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
});

test('switches showcase screens by keyboard and follows a question', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /Research/ }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tab', { name: /Canvas/ })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: /Under the hood/ }).click();
  await page.getByRole('button', { name: /9\. Citations/ }).click();
  await expect(page.getByTestId('pipeline')).toContainText('Paragraph-level citations');
});

test('keeps the timeline and map in step', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Show Sydney' }).click();
  await page.getByRole('button', { name: 'Show Canberra' }).click();
  await expect(page.locator('#role-anu')).toHaveAttribute('open', '');
  await expect(page.getByTestId('camera')).toHaveAttribute('data-view', 'near');
  // Scaled four times, the wide drawing turns into thick bars: it has to give way to the detail one.
  await expect(page.getByAltText('Map of South Asia, South-East Asia and Australia')).toHaveCSS('opacity', '0');
  await page.locator('#role-datafree summary').click();
  await expect(page.getByTestId('camera')).toHaveAttribute('data-view', 'wide');
  await expect(page.getByRole('button', { name: 'Show Sydney' })).toHaveAttribute('aria-pressed', 'true');
});

test('traces a selected skill and moves with the arrow keys', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#expertise');
  await section.getByRole('button', { name: 'Kubernetes', exact: true }).focus();
  await expect(section.getByRole('link', { name: /In practice: 108\+/ })).toBeVisible();
  await expect(section.getByTestId('connector').first()).toBeAttached();
  await page.keyboard.press('ArrowDown');
  await expect(section.getByRole('button', { name: 'CI/CD', exact: true })).toBeFocused();
});

test('plays the first chess puzzle to mate', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'd1, white rook' }).click();
  await page.getByRole('button', { name: 'd8, empty, can move here' }).click();
  await expect(page.locator('#beyond')).toContainText('Rd8, mate');
});

test('explains the selected component and reorders the ranking', async ({ page }) => {
  await page.goto('/work/indylaw');
  await page.getByRole('button', { name: 'Reranking' }).first().click();
  await expect(page.getByRole('heading', { level: 3, name: 'Reranking' })).toBeVisible();
  const first = page.getByTestId('fused').locator('li[data-rank="0"]');
  const slider = page.getByRole('slider', { name: 'Balance the two rankings' });
  await slider.fill('0');
  await expect(first).toContainText('Names the section directly');
  await slider.fill('100');
  await expect(first).toContainText('Same principle, different wording');
});

test('filters the drafts by subject', async ({ page }) => {
  await page.goto('/notes');
  await expect(page.locator('article')).toHaveCount(10);
  await page.getByRole('button', { name: 'Leadership and startups' }).click();
  await expect(page.locator('article')).toHaveCount(1);
});

test('animates the step from the homepage into the case study', async ({ page }) => {
  await page.addInitScript(() => {
    const original = document.startViewTransition?.bind(document);
    if (!original) return;
    document.startViewTransition = ((...args: Parameters<typeof original>) => {
      document.documentElement.dataset.transitioned = 'true';
      return original(...args);
    }) as typeof original;
  });
  await page.goto('/');
  await page.getByRole('link', { name: 'Read the case study', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/indylaw$/);
  await expect(page.locator('html')).toHaveAttribute('data-transitioned', 'true');
});

test('every example link lands on a section that exists', async ({ request }) => {
  const hrefs = new Set([...work, ...Object.values(evidence)].map((entry) => entry.href));
  for (const href of hrefs) {
    const [path, anchor] = href.split('#');
    const response = await request.get(path!);
    expect(response.status(), href).toBe(200);
    if (anchor) expect(await response.text(), href).toContain(`id="${anchor}"`);
  }
});

test('serves a favicon and a social sharing image', async ({ page, request }) => {
  await page.goto('/');
  for (const selector of ['link[rel="icon"]', 'meta[property="og:image"]']) {
    const tag = page.locator(selector).first();
    const value = (await tag.getAttribute('href')) ?? (await tag.getAttribute('content'));
    const { pathname, search } = new URL(value!, page.url());
    const response = await request.get(pathname + search);
    expect(response.status(), selector).toBe(200);
    expect(response.headers()['content-type'], selector).toMatch(/^image\//);
  }
});

test('opens other sites in a new tab, so an embedded preview cannot block them', async ({ page }) => {
  for (const path of ['/', '/work/indylaw']) {
    await page.goto(path);
    const links = page.locator('a[href^="http"]');
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    expect(await links.count(), path).toBeGreaterThan(0);
  }
});

test('shows the portrait', async ({ page }) => {
  await page.goto('/');
  const portrait = page.getByRole('img', { name: 'Portrait of Ankur Vazirani' });
  await portrait.scrollIntoViewIfNeeded();
  await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});
