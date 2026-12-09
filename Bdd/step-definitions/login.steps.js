const { Given, When, Then } = require('@cucumber/cucumber');

const { RegistrationPage } = require('../pages/RegistrationPage.js');
const { LoginPage } = require('../pages/LoginPage.js');
const { readExcelData } = require('../support/excel-reader.js');

const { randomUUID } = require('node:crypto');
const fs = require('node:fs');

// Step 1 - Register a new customer

Given('a registered customer is available for login', async function () {

    this.registrationPage = new RegistrationPage(this.page);
    this.loginPage = new LoginPage(this.page);

    const excelData = readExcelData('Registration')[0];

    this.loginData = {
        ...excelData,
        Email: `login_${randomUUID()}@example.com`
    };

    await this.registrationPage.navigate();

    await this.registrationPage.openRegistrationPage();

    await this.registrationPage.fillRegistrationForm(this.loginData);

    await this.registrationPage.submitRegistration();

    await this.registrationPage.verifyRegistration();

    console.log('Test customer created successfully');

    await this.loginPage.logout();

    fs.mkdirSync('screenshots', { recursive: true });
});

// Step 2 - Navigate to Login Page

When('the customer navigates to the login page', async function () {

    await this.loginPage.openLoginPage();

    await this.page.screenshot({
        path: 'screenshots/Q3-02-login-page.png',
        fullPage: true
    });
});

// Step 3 - Enter login credentials

When('the customer enters valid login credentials', async function () {

    await this.loginPage.enterCredentials(
        this.loginData.Email,
        this.loginData.Password
    );

    await this.page.screenshot({
        path: 'screenshots/Q3-03-login-credentials.png',
        fullPage: true
    });
});

// Step 4 - Click Login

When('the customer clicks the login button', async function () {

    await this.loginPage.clickLogin();
});

// Step 5 - Verify successful login

Then('the customer should be logged in successfully', async function () {

    await this.loginPage.verifyLogin(this.loginData.Email);

    await this.page.screenshot({
        path: 'screenshots/Q3-04-login-success.png',
        fullPage: true
    });

    console.log('Customer login verification passed');
});