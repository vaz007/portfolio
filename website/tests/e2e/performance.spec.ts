import { expect, test } from '@playwright/test';

/** The IndyLaw screenshot is the largest paint on its page: it must arrive early, small and sharp. */
const PHONE = { width: 390, height: 844 };
const MAX_HERO_BYTES = 150 * 1024;

test.use({ viewport: PHONE, deviceScaleFactor: 2 });

test('serves the IndyLaw hero screenshot sized, modern and at high priority', async ({ page }) => {
  const hero = page.getByRole('img', { name: /IndyLaw research desk/ });
  const loaded = page.waitForResponse((response) => response.url().includes('indylaw-research'));

  await page.goto('/work/indylaw');
  const response = await loaded;

  expect(response.headers()['content-type']).toBe('image/webp');
  expect((await response.body()).byteLength).toBeLessThan(MAX_HERO_BYTES);
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
  await expect(hero).toHaveAttribute('srcset', /w=750.*q=90/);
});

test('sends no screenshot on the homepage or case study as a raw PNG', async ({ page }) => {
  const rawScreenshots: string[] = [];
  page.on('request', (request) => {
    if (/\/images\/indylaw-[a-z]+\.png$/.test(new URL(request.url()).pathname)) rawScreenshots.push(request.url());
  });

  for (const path of ['/', '/work/indylaw']) {
    await page.goto(path);
    for (const image of await page.getByRole('img', { name: /IndyLaw/ }).all()) {
      await image.scrollIntoViewIfNeeded();
    }
    await page.waitForLoadState('networkidle');
  }

  expect(rawScreenshots).toEqual([]);
});
