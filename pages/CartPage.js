
import { expect } from '@playwright/test';

export class CartPage {

    constructor(page) {
        this.page = page;

        // Locate the product row in the shopping cart
        this.productRow = page.getByRole('row').filter({
            hasText: 'Skinsheen Bronzer Stick'
        });

        // Quantity field inside the product row
        this.quantityInput = this.productRow.locator('input').first();

        // Update button
        this.updateButton = page.getByRole('button', {
            name: 'Update'
        });
    }

    // Verify product in cart
    async verifyCartDetails() {
        await expect(this.productRow).toBeVisible();

        await expect(this.productRow).toContainText(
            'Skinsheen Bronzer Stick'
        );

        await expect(this.productRow).toContainText('$29.50');

        await expect(this.quantityInput).toHaveValue('2');

        console.log('Cart product verified successfully');
        console.log('Product: Skinsheen Bronzer Stick');
        console.log('Unit Price: $29.50');
        console.log('Quantity: 2');
    }

    // Update product quantity
    async updateQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));

        await this.updateButton.click();

        await expect(this.quantityInput).toHaveValue(
            String(quantity)
        );

        console.log('Cart quantity updated to:', quantity);
    }
}
