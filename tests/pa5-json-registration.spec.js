import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// Read registration data from JSON file
const rawData = fs.readFileSync(
    'test-data/PartAssignment5/testdata.json',
    'utf8'
);

const testData = JSON.parse(
    rawData.replace(/^\uFEFF/, '')
);

test('PA5 Task 1 - JSON Data Driven Registration', async ({ page }) => {

    // Navigate to registration page
    await page.goto(
        'https://automationteststore.com/index.php?rt=account/create'
    );

    // Identify registration fields
    const firstName = page.locator('#AccountFrm_firstname');
    const lastName = page.locator('#AccountFrm_lastname');
    const email = page.locator('#AccountFrm_email');
    const telephone = page.locator('#AccountFrm_telephone');
    const fax = page.locator('#AccountFrm_fax');
    const company = page.locator('#AccountFrm_company');

    // Enter values from JSON file
    await firstName.fill(testData.firstName);
    await lastName.fill(testData.lastName);
    await email.fill(testData.email);
    await telephone.fill(testData.telephone);
    await fax.fill(testData.fax);
    await company.fill(testData.company);

    // Verify all six registration fields
    await expect(firstName).toHaveValue(testData.firstName);
    await expect(lastName).toHaveValue(testData.lastName);
    await expect(email).toHaveValue(testData.email);
    await expect(telephone).toHaveValue(testData.telephone);
    await expect(fax).toHaveValue(testData.fax);
    await expect(company).toHaveValue(testData.company);

    console.log('First Name verified:', testData.firstName);
    console.log('Last Name verified:', testData.lastName);
    console.log('Email verified:', testData.email);
    console.log('Telephone verified:', testData.telephone);
    console.log('Fax verified:', testData.fax);
    console.log('Company verified:', testData.company);

    // Capture screenshot
    await page.screenshot({
        path: 'screenshots/PartAssignment5/PA5-01-json-registration.png',
        fullPage: true
    });

    console.log('All six JSON registration fields verified successfully');

    // Wait for visual observation during local execution
    if (!process.env.CI) {
        await page.waitForTimeout(5000);
    }

});
