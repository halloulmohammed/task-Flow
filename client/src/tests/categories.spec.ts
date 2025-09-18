// import { test, expect } from '@playwright/test';

// test.describe('Category Management', () => {
//   let categoryName: string;

//   test.beforeEach(async ({ page }) => {
//     await page.goto('http://localhost:5173/');

//     // Sign in
//     await page.getByRole('button', { name: 'Sign In' }).click();
//     await page.getByRole('textbox', { name: 'Email address' }).fill('testtest@gmail.com');
//     await page.getByRole('textbox', { name: 'Enter your password' }).fill('12345678');
//     await page.getByRole('main').getByRole('button', { name: 'Sign In' }).click();

//     // Navigate to categories
//     await page.getByRole('button', { name: 'Categories' }).click();
//   });

//   test('should create a new category successfully', async ({ page }) => {
//     await page.getByText('Add CategoryAdd').click();

//     categoryName = `new category ${Date.now()}`;
//     await page.getByRole('textbox', { name: 'Enter category name' }).fill(categoryName);

//     // Choose a color
//     await page.locator('.w-10.h-10.sm\\:w-12.sm\\:h-12.rounded-lg.bg-purple-500').click();

//     // Click Add Category button
//     await page.getByRole('button', { name: 'Add Category' }).nth(2).click();

//     // Verify category appears
//     const categoryCard = page.locator('div').filter({ hasText: categoryName }).first();
//     await expect(categoryCard).toBeVisible();
//   });

//   test('should update the existing category successfully', async ({ page }) => {
//     // Find the category card by exact name
//     const categoryCard = page.locator('div').filter({ hasText: categoryName }).first();
//     await expect(categoryCard).toBeVisible({ timeout: 10000 });

//     // Use **only the edit button inside this card**
//     const editButton = categoryCard.locator('button[aria-label="Edit category"]').first();
//     await expect(editButton).toBeVisible({ timeout: 10000 });
//     await editButton.click();

//     // Update the category name
//     const categoryInput = page.getByRole('textbox', { name: 'Enter category name' });
//     await expect(categoryInput).toBeVisible();
//     const updatedCategoryName = `${categoryName} updated`;
//     await categoryInput.fill(updatedCategoryName);

//     await page.getByRole('button', { name: 'Update Category' }).click();

//     // Verify updated category appears
//     const updatedCategoryCard = page.locator('div').filter({ hasText: updatedCategoryName }).first();
//     await expect(updatedCategoryCard).toBeVisible();
//   });
  
  
// });


import { test, expect } from '@playwright/test';

test.describe('Category Management', () => {
  let categoryName: string;

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173/');

    // Sign in
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('textbox', { name: 'Email address' }).fill('testtest@gmail.com');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('12345678');
    await page.getByRole('main').getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('button', { name: 'Categories' }).click();
  });

  test('should create a new category successfully', async ({ page }) => {
    await page.getByText('Add CategoryAdd').click();

    categoryName = `new category ${Date.now()}`;
    await page.getByRole('textbox', { name: 'Enter category name' }).fill(categoryName);
    await page.locator('.w-10.h-10.sm\\:w-12.sm\\:h-12.rounded-lg.bg-purple-500').click();
    await page.getByRole('button', { name: 'Add Category' }).nth(2).click();
    const categoryCard = page.locator('div').filter({ hasText: categoryName }).first();
    await expect(categoryCard).toBeVisible();
  });

  test('should update the existing category successfully', async ({ page }) => {
    // Find the category card by exact name
    const categoryCard = page.locator('div').filter({ hasText: categoryName }).first();
    await expect(categoryCard).toBeVisible({ timeout: 10000 });
    const editButton = categoryCard.locator('button[aria-label="Edit category"]').first();
    await expect(editButton).toBeVisible({ timeout: 10000 });
    await editButton.click();

    // Update the category name
    const categoryInput = page.getByRole('textbox', { name: 'Enter category name' });
    await expect(categoryInput).toBeVisible();
    const updatedCategoryName = `${categoryName} updated`;
    await categoryInput.fill(updatedCategoryName);
    await page.getByRole('button', { name: 'Update Category' }).click();

    // Verify updated category appears
    const updatedCategoryCard = page.locator('div').filter({ hasText: updatedCategoryName }).first();
    await expect(updatedCategoryCard).toBeVisible();
  });

  test('should show validation error when creating a category without a name', async ({ page }) => {
    await page.getByText('Add CategoryAdd').click();
    await page.getByRole('button', { name: 'Add Category' }).nth(2).click();
    await expect(page.getByText('Please enter a category name')).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();
  });
});

