const { expect } = require('@playwright/test');

class WishlistPage {

    constructor(page) {
        this.page = page;

        this.productName = '';

        // Corrected Wishlist button locator
        this.addToWishlistButton = page.locator(
            '.add-to-wishlist-button'
        );

        this.successMessage = page.locator(
            '#bar-notification'
        );

        // Unique header Wishlist link
        this.wishlistLink = page.getByRole('link', {
            name: /^Wishlist\s*\(\d+\)$/i
        });
    }

    async navigate() {

        await this.page.goto(
            'https://demowebshop.tricentis.com/',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );

        await expect(this.wishlistLink).toBeVisible({
            timeout: 15000
        });

        console.log('Demo Web Shop opened successfully');
    }

    async openProduct(productName) {

        this.productName = productName;

        await this.page.getByRole('link', {
            name: productName,
            exact: true
        }).first().click();

        await expect(
            this.page.locator('.product-name h1')
        ).toContainText(productName);

        console.log('Product opened:', productName);
    }

    async addToWishlist() {

        await expect(
            this.addToWishlistButton
        ).toBeVisible({
            timeout: 15000
        });

        await this.addToWishlistButton.click();

        console.log('Add to Wishlist clicked');
    }

    async verifySuccessMessage() {

        await expect(this.successMessage).toContainText(
            'The product has been added to your wishlist',
            {
                timeout: 15000
            }
        );

        console.log('Wishlist success message verified');
    }

    async verifyWishlist() {

        await this.wishlistLink.click();

        await expect(this.page).toHaveURL(/wishlist/);

        await expect(
            this.page.locator('.cart-item-row').filter({
                hasText: this.productName
            })
        ).toBeVisible({
            timeout: 15000
        });

        console.log(
            'Product verified in Wishlist:',
            this.productName
        );
    }
}

module.exports = { WishlistPage };