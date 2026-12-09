const { expect } = require('@playwright/test');

class RegistrationPage {

    constructor(page) {

        this.page = page;

        this.registerLink = page.locator('.ico-register');

        this.genderMale = page.locator('#gender-male');

        this.genderFemale = page.locator('#gender-female');

        this.firstName = page.locator('#FirstName');

        this.lastName = page.locator('#LastName');

        this.email = page.locator('#Email');

        this.password = page.locator('#Password');

        this.confirmPassword = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');

        this.successMessage = page.locator('.result');

    }

    async navigate() {

        await this.page.goto(
            'https://demowebshop.tricentis.com/'
        );

        await expect(this.registerLink).toBeVisible();

        console.log('Demo Web Shop launched successfully');

    }

    async openRegistrationPage() {

        await this.registerLink.click();

        await expect(this.firstName).toBeVisible();

        console.log('Registration page opened successfully');

    }

    async fillRegistrationForm(data) {

        if (data.Gender === 'Male') {

            await this.genderMale.check();

        } else {

            await this.genderFemale.check();

        }

        await this.firstName.fill(data.FirstName);

        await this.lastName.fill(data.LastName);

        await this.email.fill(data.Email);

        await this.password.fill(data.Password);

        await this.confirmPassword.fill(
            data.ConfirmPassword
        );

        console.log('Registration details entered successfully');

    }

    async submitRegistration() {

        await this.registerButton.click();

        console.log('Registration form submitted');

    }

    async verifyRegistration() {

        await expect(this.successMessage).toContainText(
            'Your registration completed'
        );

        console.log('User registration completed successfully');

    }

}

module.exports = { RegistrationPage };