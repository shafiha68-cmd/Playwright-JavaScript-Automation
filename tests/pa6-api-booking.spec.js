import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

test('PA6 Task 1 - Dynamic POST Booking API @api', async ({ request }, testInfo) => {

    // Step 1: Generate dynamic test data

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    const totalPrice = faker.number.int({
        min: 100,
        max: 10000
    });

    // Step 2: Generate dynamic booking dates

    const today = DateTime.now();

    const checkIn = today.toISODate();

    const checkOut = today.plus({
        days: 1
    }).toISODate();

    // Step 3: Construct dynamic request body

    const requestBody = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: true,
        bookingdates: {
            checkin: checkIn,
            checkout: checkOut
        },
        additionalneeds: 'super bowls'
    };

    console.log('\n===== DYNAMIC REQUEST BODY =====');

    console.log(JSON.stringify(requestBody, null, 2));

    await testInfo.attach('API Request Body', {
        body: JSON.stringify(requestBody, null, 2),
        contentType: 'application/json'
    });

    // Step 4: Send POST API request

    const response = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            data: requestBody
        }
    );

    // Step 5: Capture API response

    console.log('\n===== API RESPONSE STATUS =====');

    console.log('Status Code:', response.status());

    const responseText = await response.text();

    console.log('\n===== API RESPONSE BODY =====');

    console.log(responseText);

    await testInfo.attach('API Response', {
        body: responseText,
        contentType: 'text/plain'
    });

    // Step 6: Validate status code

    expect(response.status()).toBe(200);

    console.log('PASS: Status code is 200');

    const responseBody = JSON.parse(responseText);

    // Step 7: Validate booking ID

    expect(responseBody.bookingid).toEqual(
        expect.any(Number)
    );

    console.log('PASS: Booking ID generated');

    // Step 8: Validate response data

    expect(responseBody.booking.firstname)
        .toBe(requestBody.firstname);

    console.log('PASS: First name verified');

    expect(responseBody.booking.lastname)
        .toBe(requestBody.lastname);

    console.log('PASS: Last name verified');

    expect(responseBody.booking.totalprice)
        .toBe(requestBody.totalprice);

    console.log('PASS: Total price verified');

    expect(responseBody.booking.depositpaid)
        .toBe(requestBody.depositpaid);

    console.log('PASS: Deposit paid verified');

    expect(responseBody.booking.bookingdates.checkin)
        .toBe(requestBody.bookingdates.checkin);

    console.log('PASS: Check-in date verified');

    expect(responseBody.booking.bookingdates.checkout)
        .toBe(requestBody.bookingdates.checkout);

    console.log('PASS: Checkout date verified');

    expect(responseBody.booking.additionalneeds)
        .toBe(requestBody.additionalneeds);

    console.log('PASS: Additional needs verified');

    console.log('\n================================');

    console.log('Booking ID:', responseBody.bookingid);

    console.log('All API validations passed successfully');

    console.log('================================');

});
