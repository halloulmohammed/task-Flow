// // client/tests/signup.spec.ts
// import { test, expect } from '@playwright/test';

// // Base URL for the frontend application
// const BASE_URL = 'http://localhost:5173';

// // Test suite for the signup flow
// test.describe('TaskFlow Signup Flow', () => {
//   // Test case: Successful signup with redirect to login
//   test('should successfully sign up and redirect to login', async ({ page }) => {
//     // Generate a unique email using timestamp
//     const uniqueEmail = `test${Date.now()}@example.com`;

//     // Navigate to the signup page
//     await page.goto(`${BASE_URL}/signup`);

//     // Fill in the signup form using placeholder-based locators
//     await page.getByPlaceholder(/full name/i).fill('John Doe');
//     await page.getByPlaceholder(/email/i).fill(uniqueEmail);
//     await page.getByPlaceholder(/create a password/i).fill('Password123!');
//     await page.getByPlaceholder(/confirm your password/i).fill('Password123!');

//     // Click the "Create Account" button
//     await page.getByRole('button', { name: /create account/i }).click();

//     // Wait for the success message
//     await expect(page.getByText(/account created successfully/i)).toBeVisible();

//     // Verify redirect to login page
//     await expect(page).toHaveURL(/.*login/);
//   });

//   // Test case: Duplicate email error
//   test('should show error for duplicate email', async ({ page }) => {
//     // Use a known email that already exists (assuming test@example.com is registered)
//     const duplicateEmail = 'test@example.com';

//     // Navigate to the signup page
//     await page.goto(`${BASE_URL}/signup`);

//     // Fill in the signup form with a duplicate email
//     await page.getByPlaceholder(/full name/i).fill('Jane Doe');
//     await page.getByPlaceholder(/email/i).fill(duplicateEmail);
//     await page.getByPlaceholder(/create a password/i).fill('Password123!');
//     await page.getByPlaceholder(/confirm your password/i).fill('Password123!');

//     // Click the "Create Account" button
//     await page.getByRole('button', { name: /create account/i }).click();

//     // Verify the duplicate email error message
//     await expect(page.getByText(/Account is already existed with this account/i)).toBeVisible();
//   });

//   // Test case: Mismatched passwords error
//   test('should show error for mismatched passwords', async ({ page }) => {
//     // Navigate to the signup page
//     await page.goto(`${BASE_URL}/signup`);

//     // Fill in the signup form with mismatched passwords
//     await page.getByPlaceholder(/full name/i).fill('Alice Smith');
//     await page.getByPlaceholder(/email/i).fill(`test${Date.now()}@example.com`);
//     await page.getByPlaceholder(/create a password/i).fill('Password123!');
//     await page.getByPlaceholder(/confirm your password/i).fill('DifferentPassword123!');

//     // Click the "Create Account" button
//     await page.getByRole('button', { name: /create account/i }).click();

//     // Verify the mismatched passwords error message
//     await expect(page.getByText(/passwords do not match/i)).toBeVisible();
//   });
// });