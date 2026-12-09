const {
    Given,
    When,
    Then
} = require('@cucumber/cucumber');

const {
    RegistrationPage
} = require('../pages/RegistrationPage.js');

const {
    readExcelData
} = require('../support/excel-reader.js');

const {
    randomUUID
} = require('node:crypto');

Given(
    'the user opens the Demo Web Shop application',
    async function () {

        this.registrationPage =
            new RegistrationPage(this.page);

        await this.registrationPage.navigate();

    }
);

When(
    'the user navigates to the registration page',
    async function () {

        await this.registrationPage.openRegistrationPage();

        await this.page.screenshot({
            path: 'screenshots/Q3-03-registration-page.png',
            fullPage: true
        });

    }
);

When(
    'the user enters registration details from Excel',
    async function () {

        const excelData =
            readExcelData('Registration');

        this.registrationData = {
            ...excelData[0]
        };

        // Generate unique email for every execution
        const [localPart, domain] =
            this.registrationData.Email.split('@');

        this.registrationData.Email =
            `${localPart}.${randomUUID()}@${domain}`;

        console.log('Excel test data loaded successfully');

        console.log(
            'Generated Email:',
            this.registrationData.Email
        );

        await this.registrationPage.fillRegistrationForm(
            this.registrationData
        );

        await this.page.screenshot({
            path: 'screenshots/Q3-04-registration-form-filled.png',
            fullPage: true
        });

    }
);

When(
    'the user submits the registration form',
    async function () {

        await this.registrationPage.submitRegistration();

    }
);

Then(
    'the user should be registered successfully',
    async function () {

        await this.registrationPage.verifyRegistration();

        await this.page.screenshot({
            path: 'screenshots/Q3-05-registration-success.png',
            fullPage: true
        });

    }
);