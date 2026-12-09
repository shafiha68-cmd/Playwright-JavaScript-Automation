
import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { checkoutData } from '../test-data/checkout-data.js';

test('Q1 - End to End E-Commerce Automation using POM', async ({ page }) => {

    test.setTimeout(180000);

    // Create Page Objects
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 1: Open application
    await homePage.navigate();

    // STEP 2: Verify homepage
    await homePage.verifyHomePage();

    await page.screenshot({
        path: 'screenshots/01-homepage.png',
        fullPage: true
    });

    await page.waitForTimeout(2000);

    // STEP 3: Search product
    await homePage.searchProduct('Skinsheen Bronzer Stick');

    // STEP 4: Open product
    await expect(productPage.productLink.first()).toBeVisible();

    await productPage.openProduct();

    // STEP 5: Verify product details
    await productPage.verifyProductDetails();

    await page.screenshot({
        path: 'screenshots/02-product-details.png',
        fullPage: true
    });

    await page.waitForTimeout(2000);

    // STEP 6: Select quantity
    await productPage.setQuantity(2);

    // STEP 7: Add product to cart
    await productPage.addToCart();

    // STEP 8: Verify shopping cart
    await cartPage.verifyCartDetails();

    await page.screenshot({
        path: 'screenshots/03-cart-before-update.png',
        fullPage: true
    });

    await page.waitForTimeout(2000);

    // STEP 9: Update quantity
    await cartPage.updateQuantity(3);

    // STEP 10: Verify updated subtotal
    await expect(cartPage.productRow).toContainText('$88.50');

    console.log('Updated cart subtotal verified: $88.50');

    await page.screenshot({
        path: 'screenshots/04-cart-after-update.png',
        fullPage: true
    });

    await page.waitForTimeout(2000);

    // STEP 11: Proceed to Checkout
    const checkoutLink = page.locator(
        'a.top.menu_checkout:visible'
    );

    await expect(checkoutLink).toHaveCount(1);

    await expect(checkoutLink).toBeVisible();

    await checkoutLink.click();

    await expect(
        page.getByRole('radio', {
            name: /guest checkout/i
        })
    ).toBeVisible({ timeout: 15000 });

    console.log('Checkout page loaded successfully');

    // STEP 12: Select Guest Checkout
    await checkoutPage.selectGuestCheckout();

    // STEP 13: Verify Guest Checkout page
    await checkoutPage.verifyGuestCheckoutPage();

    // STEP 14: Enter personal details
    await checkoutPage.fillPersonalDetails(checkoutData);

    // STEP 15: Enter billing address
    await checkoutPage.fillAddressDetails(checkoutData);

    await page.screenshot({
        path: 'screenshots/05-guest-checkout-details.png',
        fullPage: true
    });

    await page.waitForTimeout(2000);

    // STEP 16: Submit Guest Checkout form
    await checkoutPage.continueCheckout();

    // STEP 17: Verify Checkout Confirmation page
    await checkoutPage.verifyCheckoutConfirmation();

    // STEP 18: Verify shipping and payment
    await checkoutPage.verifyShippingAndPayment();

    // STEP 19: Verify final order summary
    await checkoutPage.verifyOrderSummary();

    await page.screenshot({
        path: 'screenshots/06-checkout-confirmation.png',
        fullPage: true
    });

    await page.waitForTimeout(3000);

    // STEP 20: Confirm Order
    await checkoutPage.confirmOrder();

    // STEP 21: Verify successful order placement
    await checkoutPage.verifyOrderSuccess();

    // STEP 22: Capture final screenshot
    await page.screenshot({
        path: 'screenshots/07-order-success.png',
        fullPage: true
    });

    console.log('====================================');
    console.log('Q1 E-COMMERCE AUTOMATION COMPLETED');
    console.log('ORDER PLACED SUCCESSFULLY');
    console.log('ALL ASSERTIONS PASSED');
    console.log('====================================');

    // Pause browser to inspect successful order
    await page.pause();

});
