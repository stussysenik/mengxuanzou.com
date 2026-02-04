import { test, expect } from '@playwright/test';

test.describe('Mengxuan Zou Portfolio', () => {
	test('page loads successfully', async ({ page }) => {
		await page.goto('/');
		await expect(page).toHaveTitle(/Mengxuan Zou/);
	});

	test('hero section renders with title', async ({ page }) => {
		await page.goto('/');
		const heroTitle = page.locator('h1');
		await expect(heroTitle).toContainText('LIFE, AS OF LATE');
	});

	test('all chapters render', async ({ page }) => {
		await page.goto('/');

		// Check for all chapter sections
		await expect(page.locator('#hero')).toBeVisible();
		await expect(page.locator('#oman')).toBeVisible();
		await expect(page.locator('#studio')).toBeVisible();
		await expect(page.locator('#winter')).toBeVisible();
		await expect(page.locator('#healthy')).toBeVisible();
		await expect(page.locator('#finito')).toBeVisible();
	});

	test('chapter titles are visible', async ({ page }) => {
		await page.goto('/');

		await expect(page.getByText('JANUARY VACATION, OMAN')).toBeVisible();
		await expect(page.getByText('NEW STUDIO, NEW ME')).toBeVisible();
		await expect(page.getByText('EMBRACING WINTER')).toBeVisible();
		await expect(page.getByText('STAYING HEALTHY')).toBeVisible();
		await expect(page.getByText('Finito.')).toBeVisible();
	});

	test('scroll indicator is visible in hero', async ({ page }) => {
		await page.goto('/');
		const scrollIndicator = page.locator('.scroll-indicator');
		await expect(scrollIndicator).toBeVisible();
	});

	test('credits section has correct links', async ({ page }) => {
		await page.goto('/');

		// Check for social links
		const instagramLink = page.locator('a[href="https://instagram.com/mx.zou"]');
		await expect(instagramLink).toBeVisible();

		const portfolioLink = page.locator('a[href="https://mxzou.com"]');
		await expect(portfolioLink).toBeVisible();

		const stussyLink = page.locator('a[href="https://stussysenik.com"]');
		await expect(stussyLink).toBeVisible();
	});

	test('images have alt text', async ({ page }) => {
		await page.goto('/');

		// Check that images have alt attributes
		const images = page.locator('img');
		const count = await images.count();

		for (let i = 0; i < count; i++) {
			const alt = await images.nth(i).getAttribute('alt');
			expect(alt).toBeTruthy();
			expect(alt!.length).toBeGreaterThan(0);
		}
	});

	test('page is responsive on mobile viewport', async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');

		// Page should still load and display content
		await expect(page.locator('h1')).toBeVisible();
		await expect(page.locator('#finito')).toBeVisible();
	});

	test('page is responsive on tablet viewport', async ({ page }) => {
		await page.setViewportSize({ width: 768, height: 1024 });
		await page.goto('/');

		await expect(page.locator('h1')).toBeVisible();
		await expect(page.locator('#finito')).toBeVisible();
	});
});
