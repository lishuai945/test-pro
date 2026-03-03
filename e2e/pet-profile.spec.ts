import { test, expect } from '@playwright/test';

test.describe('Pet Profile Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pet');
  });

  test('shows pet info by default', async ({ page }) => {
    await expect(page.locator('text=旺财')).toBeVisible();
    await expect(page.locator('text=金毛寻回犬')).toBeVisible();
    await expect(page.locator('text=疫苗齐全')).toBeVisible();
  });

  test('switches to health records tab', async ({ page }) => {
    await page.click('text=健康记录');
    await expect(page.locator('text=健康评分')).toBeVisible();
    await expect(page.locator('text=当前体重')).toBeVisible();
  });

  test('switches to album tab', async ({ page }) => {
    await page.click('text=相册');
    await expect(page.locator('text=添加照片')).toBeVisible();
  });

  test('switches back to basic info tab', async ({ page }) => {
    await page.click('text=相册');
    await page.click('text=基本信息');
    await expect(page.locator('text=品种')).toBeVisible();
    await expect(page.locator('text=芯片号')).toBeVisible();
  });
});
