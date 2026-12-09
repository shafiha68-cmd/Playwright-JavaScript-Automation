const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.loginLink = page.locator('.ico-login');
        this.logoutLink = page.locator('.ico-logout');
        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.locator('.login-button');
        this.accountLink = page.locator('.header-links .account');
    }

    async logout() {
        await this.logoutLink.click();
        await expect(this.loginLink).toBeVisible();

        console.log('Customer logged out successfully');
    }

    async openLoginPage() {
        await this.loginLink.click();
        await expect(this.emailInput).toBeVisible();

        console.log('Login page opened successfully');
    }

    async enterCredentials(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);

        console.log('Login credentials entered');
    }

    async clickLogin() {
        await this.loginButton.click();

        console.log('Login button clicked');
    }

    async verifyLogin(email) {
        await expect(this.logoutLink).toBeVisible();
        await expect(this.accountLink).toHaveText(email);

        console.log('Login successful:', email);
    }
}

module.exports = { LoginPage };