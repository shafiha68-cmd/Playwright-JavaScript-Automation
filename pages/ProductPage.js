
import { expect } from '@playwright/test';

export class ProductPage {

    constructor(page) {
        this.page = page;

        this.productLink = page.getByRole('link', {
            name: 'Skinsheen Bronzer Stick',
            exact: true
        });

        this.productName = page.getByRole('heading', {
            name: 'Skinsheen Bronzer Stick'
        });

        this.productPrice = page.getByText('$29.50', {
            exact: true
        });

        this.quantityInput = page.locator('input[name="quantity"]');

        this.addToCartLink = page.getByRole('link', {
            name: 'Add to Cart'
        });
    }

    async openProduct() {
        await this.productLink.first().click();
    }

    async verifyProductDetails() {
        await expect(this.productName).toBeVisible();
        await expect(this.productPrice).toBeVisible();

        console.log('Product name verified: Skinsheen Bronzer Stick');
        console.log('Product price verified: $29.50');
    }

    async setQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
        console.log('Product quantity selected:', quantity);
    }

    async addToCart() {
        await this.addToCartLink.click();
        console.log('Add to Cart clicked successfully');
    }
}

