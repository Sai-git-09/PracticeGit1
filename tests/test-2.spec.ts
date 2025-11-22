import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('ring');
  await page.getByRole('link', { name: 'ring for girls in Rings' }).click();
  await expect(page.getByRole('link', { name: 'Jewellery' }).nth(3)).toBeVisible();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(1).click();
  const page1 = await page1Promise;
  await expect(page1.getByRole('heading').getByText('Plated Combo of 4 Adjustable')).toBeVisible();
  await page1.getByRole('button', { name: 'Add to cart' }).click();
  await page1.getByRole('button', { name: 'Place Order' }).click();
  await page1.getByRole('textbox').click();
  await page1.getByRole('textbox').fill('987654432');
  await page1.getByRole('button', { name: 'CONTINUE' }).click();
  await expect(page1.locator('#container')).toContainText('2');
});