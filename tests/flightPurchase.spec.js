import { test, expect } from '@playwright/test';
import fs from 'node:fs';

test('PA4 - Complete flight purchase', async ({ page }) => {

    test.setTimeout(120000);
    fs.mkdirSync('screenshots', { recursive: true });

    const capture = async (name) => {
        await page.screenshot({
            path: `screenshots/PA4-${name}.png`,
            fullPage: true
        });
    };

    await page.goto('https://blazedemo.com/');

    const from = page.locator('select[name="fromPort"]');
    const to = page.locator('select[name="toPort"]');

    await from.selectOption({ label: 'Boston' });
    await to.selectOption({ label: 'New York' });

    await expect(from.locator('option:checked')).toHaveText('Boston');
    await expect(to.locator('option:checked')).toHaveText('New York');

    await capture('01-city-selection');

    await page.getByRole('button', {
        name: 'Find Flights'
    }).click();

    const flight = page.locator('table tbody tr')
        .filter({ hasText: 'Lufthansa' }).first();

    await expect(flight).toBeVisible();

    console.log('Selected flight:', await flight.innerText());

    await capture('02-flight-results');

    await flight.getByRole('button', {
        name: 'Choose This Flight'
    }).click();

    await expect(page).toHaveURL(/purchase/i);
    await expect(page).toHaveTitle(/purchase/i);

    await capture('03-purchase-page');

    const details = [
        ['Airline:', /^Airline:\s*United$/],
        ['Flight Number:', /^Flight Number:\s*UA954$/],
        ['Price:', /^Price:\s*\$?400(?:\.00)?$/],
        ['Arbitrary Fees and Taxes:', /^Arbitrary Fees and Taxes:\s*\$?514\.76$/],
        ['Total Cost:', /^Total Cost:\s*\$?914\.76\s*$/]
    ];

    for (const [label, expected] of details) {

        const field = page.locator('p').filter({
            hasText: new RegExp('^' + label)
        });

        console.log(label, await field.allTextContents());

        await expect.soft(field).toHaveText(expected);
    }

    const fields = {
        inputName: 'Playwright JS',
        address: 'Bangalore',
        state: 'Karnataka',
        creditCardNumber: '556622337788',
        creditCardYear: '2025',
        nameOnCard: 'Playwright By Microsoft'
    };

    for (const [id, value] of Object.entries(fields)) {

        await page.locator('#' + id).fill(value);

        await expect(page.locator('#' + id))
            .toHaveValue(value);
    }

    await page.locator('#cardType').selectOption({
        label: 'American Express'
    });

    await expect(page.locator('#cardType option:checked'))
        .toHaveText('American Express');

    await page.locator('#rememberMe').check();

    await expect(page.locator('#rememberMe'))
        .toBeChecked();

    await capture('04-passenger-details');

    await page.getByRole('button', {
        name: 'Purchase Flight'
    }).click();

    await expect(page).toHaveURL(/confirmation/i);

    const idCell = page.locator('table tr')
        .filter({
            has: page.getByRole('cell', {
                name: 'Id',
                exact: true
            })
        }).locator('td').nth(1);

    await expect(idCell).toBeVisible();

    const orderId = await idCell.textContent();

    expect(orderId).not.toBeNull();
    expect(orderId.trim()).not.toBe('');

    console.log('Generated Order ID:', orderId.trim());

    await capture('05-order-confirmation');
});

