import { test, expect } from '@playwright/test';

test.describe('Authentication Functionality', () => {
  const config = {
    baseUrl: 'http://localhost:5173/login',
    credentials: {
      valid: { email: 'testtest@gmail.com', password: '12345678' },
      invalid: { email: 'invalid@gmail.com', password: 'wrongpassword' },
    },
    timeouts: {
      ui: 5000,
      navigation: 10000,
    },
  };

  // Define interface for credentials
  interface Credentials {
    email?: string;
    password?: string;
  }

  // Helper function to fill and submit login form
  async function login(page: any, { email, password }: Credentials = {}) {
    if (email) await page.fill('input#email', email);
    if (password) await page.fill('input#password', password);
    await page.click('button[type="submit"]', { timeout: config.timeouts.ui });
  }

  test.beforeEach(async ({ page }) => {
    await page.goto(config.baseUrl, { waitUntil: 'networkidle', timeout: config.timeouts.navigation });
    await page.evaluate(() => localStorage.clear());
  });

  test('should successfully login with valid credentials and redirect to dashboard', async ({ page }) => {
    await login(page, config.credentials.valid);

    await expect(page.locator('div.bg-green-500\\/10')).toContainText('Login successful! Redirecting...', { timeout: config.timeouts.ui });
    await page.waitForURL('**/dashboard', { timeout: config.timeouts.navigation });

    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeTruthy();
  });

  test('should display error message on invalid credentials', async ({ page }) => {
    await login(page, config.credentials.invalid);

    await expect(page.locator('div.bg-red-500\\/10')).toContainText('Invalid credentials', { timeout: config.timeouts.ui });
  });

  test('should prevent login with missing password', async ({ page }) => {
    await login(page, { email: config.credentials.valid.email });

    await expect(page.locator('div.bg-red-500\\/10')).not.toBeVisible({ timeout: config.timeouts.ui });
    await expect(page.locator('input#password')).toHaveAttribute('required');
  });
});



