
const { test, expect } = require('@playwright/test');

test('Q1 - Broccoli Order Placement', async ({ page }) => {

    // 1. Launch application
    await page.goto(
        'https://rahulshettyacademy.com/seleniumPractise/#/'
    );

    // 2. Locate Broccoli and click ADD TO CART
   const broccoli = page.locator('.product')
    .filter({ hasText: 'Brocolli' });

await expect(broccoli).toBeVisible();

await broccoli.getByRole('button', {
    name: 'ADD TO CART'
}).click();

    console.log('Broccoli added to cart');

    // 3. Open shopping cart
    await page.locator('a.cart-icon').click();

    // 4. Proceed to checkout
    await page.getByRole('button', {
        name: 'PROCEED TO CHECKOUT'
    }).click();

    // 5. Verify selected product
   await expect(page.locator('#productCartTables'))
    .toContainText('Brocolli');

    // 6. Place order
    await page.getByRole('button', {
        name: 'Place Order'
    }).click();

    // 7. Select India from country dropdown
    await page.locator('select')
        .selectOption({ label: 'India' });

    // 8. Accept terms and conditions
    await page.locator('input[type="checkbox"]').check();

    // 9. Click Proceed
    await page.getByRole('button', {
        name: 'Proceed'
    }).click();

    // 10. Verify confirmation message
    const confirmation = page.getByText(
        'Thank you, your order has been placed successfully',
        { exact: false }
    );

    await expect(confirmation).toBeVisible();

    // 11. Print confirmation message
    const message = await confirmation.textContent();

    console.log('Order Confirmation:', message);

});
