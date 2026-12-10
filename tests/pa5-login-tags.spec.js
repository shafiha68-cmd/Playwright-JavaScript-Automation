import { test, expect } from '@playwright/test';

const loginURL = 'https://practice.qabrains.com/ecommerce/login';

const validEmail = 'test@qabrains.com';
const validPassword = 'Password123';

test.describe('QA Brains Login Module', () => {

    // Navigate before every test
    test.beforeEach(async ({ page }) => {

        await page.goto(loginURL);

        await expect(
            page.getByRole('button', { name: /^login/i })
        ).toBeVisible();

    });

    // =====================================
    // SMOKE TESTING
    // =====================================

    test('Verify valid login @smoke @login', async ({ page }) => {

        await page.getByPlaceholder('eg. user@user.com')
            .fill(validEmail);

        await page.locator('input[type="password"]')
            .fill(validPassword);

        await page.screenshot({
            path: 'screenshots/PartAssignment5/PA5-05-smoke-credentials.png',
            fullPage: true
        });

        await page.getByRole('button', {
            name: /^login/i
        }).click();

        // Verify redirection after login
        await expect(page).toHaveURL('https://practice.qabrains.com/ecommerce');

        console.log('Smoke test: Login successful');
        console.log('Redirected URL:', page.url());

        await page.screenshot({
            path: 'screenshots/PartAssignment5/PA5-06-smoke-login-success.png',
            fullPage: true
        });

        if (!process.env.CI) {
            await page.waitForTimeout(5000);
        }

    });

    // =====================================
    // REGRESSION TESTING
    // =====================================

    test('Verify invalid password @regression @login', async ({ page }) => {

        await page.getByPlaceholder('eg. user@user.com')
            .fill(validEmail);

        await page.locator('input[type="password"]')
            .fill('WrongPassword123');

        await page.getByRole('button', {
            name: /^login/i
        }).click();

        const errorMessage = page.getByText(
            /invalid credentials|invalid email|invalid password|incorrect|not match|wrong password|login failed|invalid login/i
        ).first();

        await expect(errorMessage).toBeVisible();

        await expect(page).toHaveURL(/\/login/);

        console.log('Regression test: Invalid login verified');
        console.log('Error message:', await errorMessage.innerText());

        await page.screenshot({
            path: 'screenshots/PartAssignment5/PA5-07-regression-invalid-login.png',
            fullPage: true
        });

        if (!process.env.CI) {
            await page.waitForTimeout(5000);
        }

    });

    // =====================================
    // SANITY TESTING
    // =====================================

    test('Verify empty email validation @sanity @login', async ({ page }) => {

        const emailField = page.getByPlaceholder(
            'eg. user@user.com'
        );

        await emailField.fill('');

        await page.locator('input[type="password"]')
            .fill(validPassword);

        await page.getByRole('button', {
            name: /^login/i
        }).click();

        const nativeValidation = await emailField.evaluate(
            element => element.validity.valueMissing
        );

        if (nativeValidation) {

            const message = await emailField.evaluate(
                element => element.validationMessage
            );

            expect(message).not.toBe('');

            console.log('Validation message:', message);

        } else {

            const validationMessage = page.getByText(
                /email is required|email required|enter your email|email cannot be empty|email is mandatory|required field/i
            ).first();

            await expect(validationMessage).toBeVisible();

            console.log(
                'Validation message:',
                await validationMessage.innerText()
            );

        }

        await expect(page).toHaveURL(/\/login/);

        console.log('Sanity test: Empty email validation successful');

        await page.screenshot({
            path: 'screenshots/PartAssignment5/PA5-08-sanity-empty-email.png',
            fullPage: true
        });

        if (!process.env.CI) {
            await page.waitForTimeout(5000);
        }

    });

});

