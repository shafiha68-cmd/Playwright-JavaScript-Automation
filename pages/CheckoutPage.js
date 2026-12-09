
import { expect } from '@playwright/test';

export class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Guest Checkout option
        this.guestCheckoutOption = page.getByRole('radio', {
            name: /guest checkout/i
        });

        // Personal details
        this.firstName = page.locator('#guestFrm_firstname');
        this.lastName = page.locator('#guestFrm_lastname');
        this.email = page.locator('#guestFrm_email');
        this.telephone = page.locator('#guestFrm_telephone');

        // Address details
        this.company = page.locator('#guestFrm_company');
        this.address1 = page.locator('#guestFrm_address_1');
        this.address2 = page.locator('#guestFrm_address_2');
        this.city = page.locator('#guestFrm_city');
        this.postcode = page.locator('#guestFrm_postcode');

        // Country and Region
        this.country = page.locator('#guestFrm_country_id');
        this.region = page.locator('#guestFrm_zone_id');

        // Continue button
        this.continueButton = page.getByRole('button', {
            name: /continue/i
        }).last();

        // Order confirmation heading
        this.confirmationHeading = page.getByRole('heading', {
            name: /checkout confirmation/i
        });

        // Product row on confirmation page
        this.orderProductRow = page.getByRole('row').filter({
            hasText: 'Skinsheen Bronzer Stick'
        }).filter({
            hasText: '$88.50'
        });

        // Confirm Order control
        this.confirmOrderButton = page
            .getByRole('button', { name: /confirm order/i })
            .or(page.getByRole('link', {
                name: /confirm order/i
            }));
    }

    // Select Guest Checkout
    async selectGuestCheckout() {

        await this.guestCheckoutOption.check();

        await this.continueButton.click();

        await expect(this.page).toHaveURL(/guest_step_1/);

        console.log('Guest Checkout selected successfully');
    }

    // Verify Guest Checkout page
    async verifyGuestCheckoutPage() {

        await expect(
            this.page.getByRole('heading', {
                name: /guest checkout/i
            })
        ).toBeVisible();

        console.log('Guest Checkout Step 1 loaded');
    }

    // Enter personal details
    async fillPersonalDetails(data) {

        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.telephone.fill(data.telephone);

        console.log('Personal details entered successfully');
    }

    // Enter billing address
    async fillAddressDetails(data) {

        await this.address1.fill(data.address1);
        await this.city.fill(data.city);
        await this.postcode.fill(data.postcode);

        const selectedCountry = await this.country
            .locator('option:checked').innerText();

        if (selectedCountry.trim() !== data.country) {

            await this.country.selectOption({
                label: data.country
            });
        }

        await expect(this.region).toBeEnabled();

        await expect(
            this.region.locator('option').filter({
                hasText: data.region
            })
        ).toHaveCount(1);

        await this.region.selectOption({
            label: data.region
        });

        await expect(
            this.country.locator('option:checked')
        ).toHaveText(data.country);

        await expect(
            this.region.locator('option:checked')
        ).toHaveText(data.region);

        console.log('Country verified:', data.country);
        console.log('Region verified:', data.region);
        console.log('Address details entered successfully');
    }

    // Submit Guest Checkout form
    async continueCheckout() {

        await expect(
            this.region.locator('option:checked')
        ).toHaveText('Greater London');

        await expect(this.continueButton).toBeEnabled();

        await this.continueButton.click();

        await expect(this.page).not.toHaveURL(
            /guest_step_1/,
            { timeout: 15000 }
        );

        console.log('Guest Checkout Step 1 submitted successfully');
        console.log('Current URL:', this.page.url());
    }

    // Verify final checkout confirmation page
    async verifyCheckoutConfirmation() {

        await expect(this.confirmationHeading).toBeVisible({
            timeout: 15000
        });

        console.log('Checkout Confirmation page loaded');
    }

    // Verify shipping and payment methods
    async verifyShippingAndPayment() {

        await expect(this.page.locator('body'))
            .toContainText('Flat Shipping Rate');

        await expect(this.page.locator('body'))
            .toContainText('Cash On Delivery');

        console.log('Shipping method verified: Flat Shipping Rate');
        console.log('Payment method verified: Cash On Delivery');
    }

    // Verify final order details
    async verifyOrderSummary() {

        await expect(this.orderProductRow).toBeVisible();

        await expect(this.orderProductRow)
            .toContainText('Skinsheen Bronzer Stick');

        await expect(this.orderProductRow)
            .toContainText('$29.50');

        await expect(
            this.orderProductRow.getByRole('cell', {
                name: '3',
                exact: true
            })
        ).toBeVisible();

        await expect(this.orderProductRow)
            .toContainText('$88.50');

        // Verify shipping charge
        await expect(
            this.page.getByRole('row').filter({
                hasText: 'Flat Shipping Rate'
            }).filter({
                hasText: '$2.00'
            }).first()
        ).toBeVisible();

        // Verify grand total
        await expect(
            this.page.getByRole('row').filter({
                hasText: '$90.50'
            }).first()
        ).toBeVisible();

        console.log('Product verified: Skinsheen Bronzer Stick');
        console.log('Unit price verified: $29.50');
        console.log('Quantity verified: 3');
        console.log('Subtotal verified: $88.50');
        console.log('Shipping charge verified: $2.00');
        console.log('Grand total verified: $90.50');
    }

    // Confirm the demo order
    async confirmOrder() {

        await expect(this.confirmOrderButton).toBeVisible();

        await this.confirmOrderButton.click();

        console.log('Confirm Order clicked successfully');
    }

    // Verify successful order placement
    async verifyOrderSuccess() {

        await expect(
            this.page.getByRole('heading', {
                name: /your order has been processed/i
            })
        ).toBeVisible({
            timeout: 20000
        });

        console.log('Order placed successfully');
        console.log('Order confirmation verified');
    }
}
