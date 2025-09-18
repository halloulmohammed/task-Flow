import { test, expect } from '@playwright/test';

test.describe('Tasks feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('textbox', { name: 'Email address' }).fill('testtest@gmail.com');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('12345678');
    await page.getByRole('main').getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('button', { name: 'Tasks', exact: true }).click();
  });

  test('should create a new task successfully', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Task' }).click();

    const uniqueTitle = `new task ${Date.now()}`;
    await page.getByRole('textbox', { name: 'Title *' }).fill(uniqueTitle);
    await page.getByRole('textbox', { name: 'Description' }).fill('description of new task');
    await page.getByPlaceholder('Due Date').fill('2025-09-18');

    // Priority
    await page.locator('div')
      .filter({ hasText: /^LowMediumHighPriority$/ })
      .getByRole('combobox')
      .selectOption('low');

    // Category
    await page.locator('form div')
      .filter({ hasText: 'Select' })
      .getByRole('combobox')
      .selectOption('Work');

    await page.locator('button').filter({ hasText: /^Add Task$/ }).click();

    // Verify new task in list
    const taskCard = page.locator('.flex-1.min-w-0').filter({ hasText: uniqueTitle }).last();
    await expect(taskCard).toBeVisible();
  });

  test('should show validation error when creating a task without title', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Task' }).click();

    // Leave Title empty
    await page.getByRole('textbox', { name: 'Description' }).fill('task without title');
    await page.getByPlaceholder('Due Date').fill('2025-09-19');

    // Priority
    await page.locator('div')
      .filter({ hasText: /^LowMediumHighPriority$/ })
      .getByRole('combobox')
      .selectOption('medium');

    // Category
    await page.locator('form div')
      .filter({ hasText: 'Select' })
      .getByRole('combobox')
      .selectOption('Work');

    await page.locator('button').filter({ hasText: /^Add Task$/ }).click();

    // Verify validation message
    await expect(page.getByText(/please enter a task title/i)).toBeVisible();
  });

    test('should update an existing task successfully', async ({ page }) => {
    // Click the pencil button for the second task in the list
    const pencilButton = page.locator('div:nth-child(2) > .flex.items-start > .flex.items-center.space-x-2 > .p-2.text-gray-400.hover\\:text-blue-400');
    await expect(pencilButton).toBeVisible({ timeout: 10000 });
    await pencilButton.click();

    // Update title and description
    const titleInput = page.getByRole('textbox', { name: 'Title *' });
    await expect(titleInput).toBeVisible({ timeout: 10000 });
    await titleInput.fill('updated task');

    const descriptionInput = page.getByRole('textbox', { name: 'Description' });
    await descriptionInput.fill('description of test updated task');

    // Save changes
    await page.getByRole('button', { name: 'Update Task' }).click();

    // Verify updated task appears
    const updatedTaskCard = page.getByText('updated taskdescription of').nth(1);
    await expect(updatedTaskCard).toBeVisible();
    await updatedTaskCard.click();
    await page.getByRole('button', { name: 'Close' }).click();
  });

});
