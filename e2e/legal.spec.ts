import { test, expect } from '@playwright/test';

// Privacy policy and terms (NAB-159), visited logged out. Nothing is submitted.
const DRAFT_NOTICE = 'مسودة — قيد المراجعة القانونية، النص النهائي قد يختلف';

const legalPages = [
  { path: '/privacy', heading: 'سياسة الخصوصية' },
  { path: '/terms', heading: 'الشروط والأحكام' },
];

for (const { path, heading } of legalPages) {
  test(`${path} renders in Arabic, right to left, with the draft banner`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(path);

    const html = page.locator('html');
    await expect(html).toHaveAttribute('lang', 'ar');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toHaveText(heading);
    await expect(page.getByText(/^آخر تحديث:/)).toBeVisible();
    // The banner is on while LEGAL_DRAFT is true; drop this check when the final text goes live.
    await expect(page.getByRole('alert').filter({ hasText: DRAFT_NOTICE })).toBeVisible();

    await page.waitForLoadState('load'); // not networkidle: Next keeps prefetching links
    expect(errors).toEqual([]);
  });

  test(`the footer link opens ${path}`, async ({ page }) => {
    await page.goto('/about');

    await page.getByRole('contentinfo').getByRole('link', { name: heading }).click();

    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('h1')).toHaveText(heading);
  });
}

test('the register form links to the terms and the privacy policy', async ({ page }) => {
  await page.goto('/register');

  const form = page.locator('form');
  await expect(form.getByText(/بإنشاء حسابك فإنك توافق على/)).toBeVisible();
  await expect(form.getByRole('link', { name: 'الشروط والأحكام' })).toHaveAttribute('href', '/terms');
  await expect(form.getByRole('link', { name: 'سياسة الخصوصية' })).toHaveAttribute('href', '/privacy');

  await form.getByRole('link', { name: 'سياسة الخصوصية' }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator('h1')).toHaveText('سياسة الخصوصية');
});
