import { test, expect } from '@playwright/test';

test.describe('Page Navigation', () => {
  test('welcome page loads correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=萌宠之家')).toBeVisible();
    await expect(page.locator('text=立即开始')).toBeVisible();
    await expect(page.locator('text=已有账号？登录')).toBeVisible();
  });

  test('navigates from welcome to pet page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=立即开始');
    await expect(page).toHaveURL('/pet');
    await expect(page.locator('text=旺财')).toBeVisible();
  });

  test('tab bar navigation works', async ({ page }) => {
    await page.goto('/pet');

    // Navigate to Shop
    await page.click('text=商城');
    await expect(page).toHaveURL('/shop');
    await expect(page.locator('text=萌宠商城')).toBeVisible();

    // Navigate to Community
    await page.click('text=社区');
    await expect(page).toHaveURL('/community');
    await expect(page.locator('text=PetPixel')).toBeVisible();

    // Navigate to Profile
    await page.click('text=我的');
    await expect(page).toHaveURL('/profile');
    await expect(page.locator('text=旺财的铲屎官')).toBeVisible();

    // Navigate back to Home
    await page.click('text=首页');
    await expect(page).toHaveURL('/pet');
  });
});
