const { Given, When, Then } = require('@cucumber/cucumber');

const { RegistrationPage } = require(
    '../pages/RegistrationPage.js'
);

const { EmailFriendPage } = require(
    '../pages/EmailFriendPage.js'
);

const { readExcelData } = require(
    '../support/excel-reader.js'
);

const { randomUUID } = require('node:crypto');

const fs = require('node:fs');


// Step 1 - Register a unique customer

Given(
    'a registered customer is available to email a product',
    async function () {

        this.registrationPage = new RegistrationPage(
            this.page
        );

        this.emailFriendPage = new EmailFriendPage(
            this.page
        );

        const registrationData =
            readExcelData('Registration')[0];

        this.customerData = {
            ...registrationData,
            Email: `emailfriend_${randomUUID()}@example.com`
        };

        await this.registrationPage.navigate();

        await this.registrationPage.openRegistrationPage();

        await this.registrationPage.fillRegistrationForm(
            this.customerData
        );

        await this.registrationPage.submitRegistration();

        await this.registrationPage.verifyRegistration();

        fs.mkdirSync('screenshots', {
            recursive: true
        });

        console.log('Registered customer created successfully');
    }
);


// Step 2 - Read Excel data and open product

When(
    'the customer selects a product to email',
    async function () {

        this.emailData = readExcelData('EmailFriend')[0];

        console.log('Email test data loaded from Excel');

        await this.emailFriendPage.openProduct(
            this.emailData.ProductName
        );

        await this.page.screenshot({
            path: 'screenshots/Q3-11-email-friend-product.png',
            fullPage: true
        });
    }
);


// Step 3 - Open Email a Friend form

When(
    'the customer opens the Email a Friend form',
    async function () {

        await this.emailFriendPage.openEmailFriendForm();

        await this.page.screenshot({
            path: 'screenshots/Q3-12-email-friend-form.png',
            fullPage: true
        });
    }
);


// Step 4 - Enter email details

When(
    'the customer enters friend email details from Excel',
    async function () {

        await this.emailFriendPage.enterEmailDetails(
            this.emailData.FriendEmail,
            this.emailData.Message,
            this.customerData.Email
        );

        await this.page.screenshot({
            path: 'screenshots/Q3-13-email-friend-details.png',
            fullPage: true
        });
    }
);


// Step 5 - Send email

When(
    'the customer sends the product email',
    async function () {

        await this.emailFriendPage.sendEmail();
    }
);


// Step 6 - Verify confirmation

Then(
    'the email success confirmation should be displayed',
    async function () {

        await this.emailFriendPage.verifySuccessMessage();

        await this.page.screenshot({
            path: 'screenshots/Q3-14-email-friend-success.png',
            fullPage: true
        });

        console.log('Email a Friend scenario completed');
    }
);