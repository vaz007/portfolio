import { expect, test } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  // The scheduler is a third party: stand in for it so the test does not depend on it.
  await context.route('https://calendly.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<p>Scheduler</p>' }),
  );
});

for (const section of ['#top', '#contact']) {
  test(`books a call in a dialog from ${section}`, async ({ page, context }) => {
    const calls: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('calendly.com')) calls.push(request.url());
    });
    await page.goto('/');
    const link = page.locator(section).getByRole('link', { name: 'Book a call' });
    const dialog = page.getByRole('dialog', { name: 'Book a call' });
    await expect(dialog).toBeHidden();
    // Nothing is fetched from the scheduler until it is asked for.
    expect(calls).toEqual([]);

    await link.focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toBeVisible();
    await expect(dialog.frameLocator('iframe').getByText('Scheduler')).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Open in a new tab' })).toBeVisible();
    expect(context.pages()).toHaveLength(1);

    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
  });
}

test('closes the booking dialog on Escape and returns focus', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('#contact').getByRole('link', { name: 'Book a call' });
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(link).toBeFocused();
});
