import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const cases = [
    {
        name: 'Empty login',
        email: '',
        password: '',
        message: 'Email and Password is required',
        screenshot: '09-empty-login'
    },
    {
        name: 'Email only',
        email: 'sibi@gmail.com',
        password: '',
        message: 'Password is required',
        screenshot: '10-email-only'
    },
    {
        name: 'Password only',
        email: '',
        password: 'sibi@gmail.com',
        message: 'Email is required',
        screenshot: '11-password-only'
    },
    {
        name: 'Invalid credentials',
        email: `invalid_${Date.now()}@example.com`,
        password: 'WrongPassword@98765',
        message: "USER Email Doesn't Exist",
        screenshot: '12-invalid-credentials'
    }
];

for (const data of cases) {

    test(`PA4 - ${data.name}`, async ({ page }) => {

        fs.mkdirSync('screenshots', { recursive: true });

        await page.goto(
            'https://freelance-learn-automation.vercel.app/login'
        );

        const email = page.locator(
            'input[type="email"], #email1'
        ).first();

        const password = page.locator(
            'input[type="password"]'
        );

        const signIn = page.getByRole('button', {
            name: /sign\s*in|log\s*in/i
        });

        await expect(email).toBeVisible();
        await expect(password).toBeVisible();
        await expect(signIn).toBeVisible();

        await email.fill(data.email);
        await password.fill(data.password);

        await signIn.click();

        await expect.soft(
            page.getByText(data.message, { exact: true })
        ).toBeVisible({ timeout: 15000 });

        await page.screenshot({
            path: `screenshots/PA4-${data.screenshot}.png`,
            fullPage: true
        });

        console.log('Expected validation:', data.message);
    });
}


