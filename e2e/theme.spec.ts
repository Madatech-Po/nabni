import { test, expect, type Locator, type Page } from '@playwright/test';
import { asRole } from './support/accounts';

// Light and dark mode (NAB-143/144) and the يَنبوع wordmark (NAB-145), checked in the browser (NAB-147).

const TO_DARK = 'التبديل إلى الوضع الداكن';
const TO_LIGHT = 'التبديل إلى الوضع الفاتح';
// M3 surface colours the body takes in each mode (src/theme/tokens.ts).
const LIGHT_BG = 'rgb(245, 250, 249)';
const DARK_BG = 'rgb(15, 26, 36)';

async function expectMode(page: Page, mode: 'light' | 'dark') {
  await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', mode);
  await expect(page.locator('body')).toHaveCSS('background-color', mode === 'dark' ? DARK_BG : LIGHT_BG);
}

/**
 * Clicks the toggle until the mode flips. The button renders with the "to dark" label until the
 * page hydrates, and a click before hydration does nothing, so retry rather than click once.
 */
async function toggleTo(page: Page, scope: Locator, mode: 'light' | 'dark') {
  const from = mode === 'dark' ? TO_DARK : TO_LIGHT;
  await expect(async () => {
    await scope.getByRole('button', { name: from }).click({ timeout: 1_000 });
    await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', mode, { timeout: 1_000 });
  }).toPass();
  // The label now offers the way back.
  await expect(scope.getByRole('button', { name: mode === 'dark' ? TO_LIGHT : TO_DARK })).toBeVisible();
}

test.describe('follows the device setting', () => {
  test.describe('dark device', () => {
    test.use({ colorScheme: 'dark' });

    test('the page starts dark', async ({ page }) => {
      await page.goto('/');
      await expectMode(page, 'dark');
      await expect(page.getByRole('banner').getByRole('button', { name: TO_LIGHT })).toBeVisible();
    });
  });

  test.describe('light device', () => {
    test.use({ colorScheme: 'light' });

    test('the page starts light', async ({ page }) => {
      await page.goto('/');
      await expectMode(page, 'light');
      await expect(page.getByRole('banner').getByRole('button', { name: TO_DARK })).toBeVisible();
    });
  });
});

test.describe('the toggle remembers the choice', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test.describe('on a light device', () => {
    test.use({ colorScheme: 'light' });

    test('switching to dark survives a reload and navigation', async ({ page }) => {
      await page.goto('/');
      await expectMode(page, 'light');
      await toggleTo(page, page.getByRole('banner'), 'dark');
      await expectMode(page, 'dark');
      expect(await page.evaluate(() => localStorage.getItem('yanboo-color-mode'))).toBe('dark');

      await page.reload({ waitUntil: 'load' });
      await expectMode(page, 'dark');

      await page.getByRole('banner').getByRole('navigation', { name: 'القائمة الرئيسية' })
        .getByRole('link', { name: 'الأسئلة الشائعة' }).click();
      await expect(page).toHaveURL(/\/faq$/);
      await expectMode(page, 'dark');

      await page.goto('/login');
      await expectMode(page, 'dark');
    });
  });

  test.describe('on a dark device', () => {
    test.use({ colorScheme: 'dark' });

    test('switching to light survives a reload and navigation', async ({ page }) => {
      await page.goto('/');
      await expectMode(page, 'dark');
      await toggleTo(page, page.getByRole('banner'), 'light');
      await expectMode(page, 'light');

      await page.reload({ waitUntil: 'load' });
      await expectMode(page, 'light');

      await page.goto('/register');
      await expectMode(page, 'light');

      // And back: the toggle still works after the reload.
      await page.goto('/');
      await toggleTo(page, page.getByRole('banner'), 'dark');
      await expectMode(page, 'dark');
    });
  });
});

test.describe('where the toggle is', () => {
  test('in the header bar on a 1280px screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    const header = page.getByRole('banner');
    await expect(header.getByRole('button', { name: /التبديل إلى الوضع/ })).toBeVisible();
    await expect(header.getByRole('button', { name: 'القائمة' })).toBeHidden();
  });

  test.describe('phone', () => {
    test.use({ viewport: { width: 375, height: 812 }, colorScheme: 'light' });

    test('inside the menu on a 375px screen, and it switches the mode', async ({ page }) => {
      await page.goto('/');
      const header = page.getByRole('banner');
      await expect(header.getByRole('button', { name: /التبديل إلى الوضع/ })).toBeHidden();

      const menu = page.getByRole('navigation', { name: 'قائمة الموقع' });
      await expect(async () => {
        await header.getByRole('button', { name: 'القائمة' }).click();
        await expect(menu).toBeVisible({ timeout: 1_000 });
      }).toPass();
      await toggleTo(page, menu, 'dark');
      await expectMode(page, 'dark');
    });
  });
});

test.describe('the يَنبوع wordmark', () => {
  for (const path of ['/', '/login', '/register']) {
    test(`is shown on ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByTestId('brand-logo').first()).toBeVisible();
      await expect(page.getByTestId('brand-logo').first()).toContainText('يَنبوع');
    });
  }

  test('links home from the site header and from the sign-in page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('banner').getByRole('link', { name: 'يَنبوع', exact: true })).toHaveAttribute('href', '/');
    // /login has no site header: its own wordmark is the way home.
    await page.goto('/login');
    await expect(page.getByRole('link', { name: 'يَنبوع', exact: true })).toHaveAttribute('href', '/');
  });

  test.describe('admin', () => {
    asRole(test, 'admin');

    test('is shown in the admin bar, next to the toggle', async ({ page }) => {
      await page.goto('/admin');
      await expect(page).toHaveURL(/\/admin\/educators$/);
      const bar = page.getByRole('banner');
      await expect(bar.getByTestId('brand-logo')).toBeVisible();
      await expect(bar.getByRole('link', { name: 'يَنبوع', exact: true })).toHaveAttribute('href', '/admin');
      await expect(bar.getByRole('button', { name: /التبديل إلى الوضع/ })).toBeVisible();
    });
  });
});
