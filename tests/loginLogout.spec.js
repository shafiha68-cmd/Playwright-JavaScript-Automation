import { test, expect } from '@playwright/test';
import fs from 'node:fs';

test('PA4 - SauceDemo login and logout', async ({ page }) => {

    fs.mkdirSync('screenshots', { recursive: true });

    await page.goto('https://www.saucedemo.com/v1/index.html');

    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const login = page.locator('#login-button');

    await expect(username).toBeVisible();

    await username.fill('standard_user');
    await password.fill('secret_sauce');

    await login.click();

    await expect(page).toHaveURL(/inventory\.html/);

    await expect(page.locator('.inventory_list'))
        .toBeVisible();

    await page.screenshot({
        path: 'screenshots/PA4-06-login-success.png',
        fullPage: true
    });

    const menu = page.getByRole('button', {
        name: 'Open Menu'
    });

    await menu.click();

    const logout = page.locator('#logout_sidebar_link');

    await expect(logout).toBeVisible();

    await page.screenshot({
        path: 'screenshots/PA4-07-menu-open.png',
        fullPage: true
    });

    await logout.click();

    await expect(page).toHaveURL(/^https:\/\/www\.saucedemo\.com\/(?:index\.html)?$/);

    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(login).toBeVisible();

    await page.screenshot({
        path: 'screenshots/PA4-08-logout-success.png',
        fullPage: true
    });

    console.log('Login and logout workflow completed');
    console.log('Actual URL:', page.url());
});

