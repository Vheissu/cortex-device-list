import { expect, test } from '@playwright/test';

test.describe('device list navigation', () => {
    test.beforeEach(async ({}, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium', 'Desktop navigation flow');
    });

    test('loads the app, switches theme and navigates between device sections', async ({ page }) => {
        await page.goto('/');

        await expect(page.getByRole('link', { name: /Quad Cortex Device List/ })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Rols Jazz CH120' })).toBeVisible();

        await page.getByRole('button', { name: 'Theme' }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

        await page.getByRole('link', { name: 'Amps', exact: true }).click();
        await expect(page).toHaveURL(/\/amps\/$/);
        await expect(page.getByPlaceholder('Device name or real gear')).toBeVisible();
        await expect(page.locator('.table-container').getByRole('button', { name: 'Rols Jazz CH120' })).toBeVisible();

        await page.getByRole('link', { name: 'Plugins', exact: true }).click();
        await expect(page).toHaveURL(/\/plugins\/$/);
        await expect(page.locator('tbody td.col-real').getByText(/Archetype|Nolly|Gojira/).first()).toBeVisible();
    });
});

test.describe('desktop tables', () => {
    test.beforeEach(async ({}, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium', 'Desktop-only table flow');
    });

    test.use({ viewport: { width: 1280, height: 900 } });

    test('searches the amps table and opens a rich device modal', async ({ page }) => {
        await page.goto('/#/amps');
        await expect(page).toHaveURL(/\/amps\/$/);

        await page.getByPlaceholder('Device name or real gear').fill('Rols Jazz');

        const table = page.locator('.table-container');
        await expect(table.getByRole('button', { name: 'Rols Jazz CH120' })).toBeVisible();
        await expect(table.getByText('Brit Blues')).toHaveCount(0);

        await table.getByRole('button', { name: 'Rols Jazz CH120' }).click();

        const modal = page.locator('.modal-content');
        await expect(modal.getByRole('heading', { name: 'Roland® JC-120 Jazz Chorus' })).toBeVisible();
        await expect(modal.getByText(/solid-state stereo combo/)).toBeVisible();
        await expect(modal.getByRole('heading', { name: 'Playing tip' })).toBeVisible();
        await expect(modal.getByRole('link', { name: /on Amazon AU/ })).toHaveAttribute('href', /amazon\.com\.au\/dp\/B010TWNTZG\?tag=figurated-22/);
        await expect.poll(() => modal.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);

        await modal.getByRole('button', { name: 'Close' }).click();
        await expect(modal).toBeHidden();
    });

    test('filters all devices by type and CorOS version', async ({ page }) => {
        await page.goto('/');

        const table = page.locator('.table-container');
        await page.getByRole('combobox', { name: /^Type\b/ }).selectOption('effect');
        await expect(table.getByText('Brit Blues').first()).toBeVisible();
        await expect(table.getByText('Rols Jazz CH120')).toHaveCount(0);

        await page.getByRole('combobox', { name: /^Type\b/ }).selectOption('amp');
        await expect(table.getByText('Rols Jazz CH120').first()).toBeVisible();
        await expect(table.getByText('Brit Blues')).toHaveCount(0);

        await page.getByRole('combobox', { name: /^Type\b/ }).selectOption('');
        await page.getByLabel('CorOS version').selectOption('4.1.0');
        await expect(page.getByRole('status')).toContainText('85 of 632');
        await expect(table.getByRole('button', { name: 'Multivoicer' })).toBeVisible();

        await page.getByRole('button', { name: 'Clear filters' }).first().click();
        await expect(page.getByRole('status')).toContainText('632 of 632');
    });

    test('keeps the table header visible while scrolling', async ({ page }) => {
        await page.goto('/');
        await page.mouse.wheel(0, 3000);

        const header = page.locator('thead th').first();
        const strip = page.locator('.strip');
        await expect.poll(async () => {
            const [h, s] = [await header.boundingBox(), await strip.boundingBox()];
            return Math.round((h?.y ?? -1) - ((s?.y ?? 0) + (s?.height ?? 0)));
        }).toBe(0);
        await expect(strip).toBeInViewport();
    });

    test('finds devices by CorOS release', async ({ page }) => {
        await page.goto('/coros/');

        await expect(page.getByLabel('CorOS version')).toHaveValue('4.1.0');
        await page.getByLabel('CorOS version').selectOption('2.0.0');
        await expect(page.getByRole('status')).toContainText('57 of 632');

        await page.getByText('Available on').click();
        await expect(page.getByRole('status')).toContainText('359 of 632');
    });

    test('searches paid plugins', async ({ page }) => {
        await page.goto('/#/plugins');

        await page.getByPlaceholder('Device name or real gear').fill('Fortin');

                await expect(page.locator('tbody tr').filter({ hasText: 'Fortin' }).first()).toBeVisible();
    });
});

test.describe('mobile layout', () => {
    test.beforeEach(async ({}, testInfo) => {
        test.skip(testInfo.project.name !== 'mobile-chromium', 'Mobile-only flow');
    });

    test('shows the real gear under each name and opens details', async ({ page }) => {
        await page.goto('/#/amps');

        const row = page.locator('tbody tr').filter({ hasText: 'Rols Jazz CH120' });
        await expect(row.locator('.device-real-inline')).toBeVisible();
        await row.getByRole('button', { name: 'Rols Jazz CH120' }).click();

        await expect(page.locator('.modal-content').getByRole('heading', { name: 'Roland® JC-120 Jazz Chorus' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.locator('.modal-content')).toBeHidden();
    });
});
