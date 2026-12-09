
import { test, expect } from '@playwright/test';

test('Q2 - Bank Manager: Add Customer, Open Account, Search and Delete', async ({ page }) => {

    // ==================================================
    // TEST DATA
    // ==================================================

    const firstName = 'John';
    const lastName = 'Tester' + Date.now();
    const postCode = '682001';

    const customerName = `${firstName} ${lastName}`;


    // ==================================================
    // STEP 1: LAUNCH APPLICATION
    // ==================================================

    await page.goto(
        'https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login'
    );

    console.log('Banking application launched successfully');


    // ==================================================
    // STEP 2: HANDLE BROWSER ALERTS
    // ==================================================

    // Register ONE listener for both customer and account alerts.
    // Playwright automatically handles the alerts when they appear.

    page.on('dialog', async dialog => {

        console.log('Browser Alert:', dialog.message());

        await dialog.accept();

    });


    // ==================================================
    // STEP 3: BANK MANAGER LOGIN
    // ==================================================

    await page.getByRole('button', {
        name: 'Bank Manager Login'
    }).click();

    // Verify manager dashboard
    await expect(
        page.getByRole('button', {
            name: 'Add Customer',
            exact: true
        }).first()
    ).toBeVisible();

    console.log('Bank Manager Login successful');


    // ==================================================
    // STEP 4: ADD CUSTOMER
    // ==================================================

    // Click Add Customer navigation button
    // first() avoids strict mode violation

    await page.getByRole('button', {
        name: 'Add Customer',
        exact: true
    }).first().click();

    // Locate customer form
    const customerForm = page.locator('form:visible');

    await expect(customerForm).toBeVisible();

    // Enter customer details

    await page.locator('input[ng-model="fName"]')
        .fill(firstName);

    await page.locator('input[ng-model="lName"]')
        .fill(lastName);

    await page.locator('input[ng-model="postCd"]')
        .fill(postCode);

    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    console.log('Post Code:', postCode);


    // ==================================================
    // STEP 5: SUBMIT CUSTOMER FORM
    // ==================================================

    // IMPORTANT:
    // Scope to the form to avoid clicking the navigation button.

    await customerForm.getByRole('button', {
        name: 'Add Customer'
    }).click();

    // The registered dialog listener handles the alert.

    console.log('Customer creation submitted');


    // ==================================================
    // STEP 6: OPEN BANK ACCOUNT
    // ==================================================

    await page.getByRole('button', {
        name: 'Open Account'
    }).click();

    // Verify customer dropdown

    await expect(
        page.locator('#userSelect')
    ).toBeVisible();

    // Select newly created customer

    await page.locator('#userSelect').selectOption({
        label: customerName
    });

    // Select Dollar currency

    await page.locator('#currency').selectOption({
        label: 'Dollar'
    });

    console.log('Selected Customer:', customerName);
    console.log('Selected Currency: Dollar');


    // ==================================================
    // STEP 7: PROCESS BANK ACCOUNT
    // ==================================================

    await page.getByRole('button', {
        name: 'Process'
    }).click();

    // The same registered dialog listener handles
    // the account creation alert.

    console.log('Bank account processing submitted');


    // ==================================================
    // STEP 8: SEARCH AND VALIDATE CUSTOMER
    // ==================================================

    await page.getByRole('button', {
        name: 'Customers'
    }).click();

    // Search using unique last name

    const searchBox = page.getByPlaceholder('Search Customer');

    await searchBox.fill(lastName);

    // Find matching customer row

    const customerRow = page.locator('tbody tr').filter({
        hasText: customerName
    });

    // Verify exactly one matching customer

    await expect(customerRow).toHaveCount(1);

    // Print customer details

    const customerDetails = await customerRow.innerText();

    console.log('Customer Details:', customerDetails);

    console.log('Customer search validation successful');


    // ==================================================
    // STEP 9: DELETE CUSTOMER
    // ==================================================

    await customerRow.getByRole('button', {
        name: 'Delete'
    }).click();

    console.log('Customer Delete button clicked');


    // ==================================================
    // STEP 10: VERIFY CUSTOMER DELETION
    // ==================================================

    await expect(customerRow).toHaveCount(0);

    console.log('Customer deleted successfully');

    console.log('Customer deletion verification passed');


    // ==================================================
    // TEST COMPLETED
    // ==================================================

    console.log('Q2 BANK MANAGER TEST COMPLETED SUCCESSFULLY');

});
