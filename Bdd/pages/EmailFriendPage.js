const { expect } = require('@playwright/test');

class EmailFriendPage {

    constructor(page) {

        this.page = page;

        this.searchInput = page.locator(
            '#small-searchterms'
        );

        this.searchButton = page.locator(
            '.search-box-button'
        );

        this.emailFriendButton = page.getByRole(
            'button',
            { name: 'Email a friend', exact: true }
        );

        this.friendEmailInput = page.getByPlaceholder(
            "Enter friend's email"
        );

        this.senderEmailInput = page.locator(
            '#YourEmailAddress'
        );

        this.personalMessageInput = page.getByPlaceholder(
            'Enter personal message (optional)'
        );

        this.sendEmailButton = page.getByRole(
            'button',
            { name: 'Send email', exact: true }
        );

        this.successMessage = page.locator('.result');
    }

    async openProduct(productName) {

        await this.searchInput.fill(productName);

        await this.searchButton.click();

        await this.page.getByRole('link', {
            name: productName,
            exact: true
        }).first().click();

        await expect(
            this.page.locator('.product-name h1')
        ).toContainText(productName);

        console.log('Product opened:', productName);
    }

    async openEmailFriendForm() {

        await this.emailFriendButton.click();

        await expect(this.page).toHaveURL(
            /productemailafriend/
        );

        await expect(
            this.friendEmailInput
        ).toBeVisible();

        console.log('Email a Friend form opened');
    }

    async enterEmailDetails(friendEmail, message, senderEmail) {

        await this.friendEmailInput.fill(friendEmail);

        await expect(
            this.senderEmailInput
        ).toHaveValue(senderEmail);

        await this.personalMessageInput.fill(message);

        console.log('Friend email entered:', friendEmail);

        console.log('Sender email verified:', senderEmail);

        console.log('Personal message entered');
    }

    async sendEmail() {

        await this.sendEmailButton.click();

        console.log('Send email button clicked');
    }

    async verifySuccessMessage() {

        await expect(this.successMessage).toContainText(
            'Your message has been sent',
            { timeout: 15000 }
        );

        console.log('Email success confirmation verified');
    }
}

module.exports = { EmailFriendPage };