
import { expect } from '@playwright/test';

export class HomePage {

    constructor(page) {
        this.page = page;

        // Search box locator
        this.searchBox = page.locator('#filter_keyword');
    }

    // Navigate to application
    async navigate() {
        await this.page.goto('https://automationteststore.com/');
    }

    // Verify homepage
    async verifyHomePage() {
        await expect(this.page).toHaveURL(
            /automationteststore\.com/
        );

        // Verify that the search box is visible
        await expect(this.searchBox).toBeVisible({
            timeout: 15000
        });

        console.log('Homepage loaded successfully');
    }

    // Search for a product
    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');

        console.log('Searching for product:', productName);
    }
}
