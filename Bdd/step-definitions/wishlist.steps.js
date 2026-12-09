const { Given, When, Then } = require('@cucumber/cucumber');

const { WishlistPage } = require('../pages/WishlistPage.js');

const { readExcelData } = require('../support/excel-reader.js');

const fs = require('node:fs');

// Step 1 - Launch application

Given('the customer opens the Demo Web Shop', async function () {

    this.wishlistPage = new WishlistPage(this.page);

    fs.mkdirSync('screenshots', {
        recursive: true
    });

    await this.wishlistPage.navigate();
});

// Step 2 - Read product from Excel

When('the customer opens a product for wishlist', async function () {

    const excelData = readExcelData('Wishlist');

    this.productName = excelData[0].ProductName;

    console.log('Product loaded from Excel:', this.productName);

    await this.wishlistPage.openProduct(this.productName);

    await this.page.screenshot({
        path: 'screenshots/Q3-07-wishlist-product.png',
        fullPage: true
    });
});

// Step 3 - Add product to Wishlist

When('the customer adds the product to the wishlist', async function () {

    await this.wishlistPage.addToWishlist();
});

// Step 4 - Verify success notification

Then('the product should be added successfully', async function () {

    await this.wishlistPage.verifySuccessMessage();

    await this.page.screenshot({
        path: 'screenshots/Q3-08-wishlist-success-message.png',
        fullPage: true
    });
});

// Step 5 - Verify product inside Wishlist

Then('the customer should see the product in the wishlist', async function () {

    await this.wishlistPage.verifyWishlist();

    await this.page.screenshot({
        path: 'screenshots/Q3-09-wishlist-product-verified.png',
        fullPage: true
    });

    console.log('Wishlist scenario completed successfully');
});