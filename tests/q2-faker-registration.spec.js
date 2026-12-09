
import { test, expect } from '@playwright/test';
import { generateStudentData } from '../test-data/student-data.js';

test('Q2 - Student Registration using Faker', async ({ page }) => {

    test.setTimeout(120000);

    // STEP 1: Generate random student data
    const student = generateStudentData();

    console.log('===== GENERATED STUDENT DATA =====');

    console.log('First Name:', student.firstName);
    console.log('Last Name:', student.lastName);
    console.log('Email:', student.email);
    console.log('Mobile:', student.mobile);
    console.log('Date of Birth:', student.dateOfBirth.toDateString());
    console.log('Gender:', student.gender);
    console.log('Hobbies:', student.hobbies.join(', '));
    console.log('Subject:', student.subject);
    console.log('Address:', student.address);
    console.log('State:', student.state);
    console.log('City:', student.city);

    // STEP 2: Validate generated data
    expect(student.firstName).not.toBe('');
    expect(student.lastName).not.toBe('');
    expect(student.email).toContain('@');
    expect(student.mobile).toMatch(/^\d{10}$/);
    expect(student.dateOfBirth).toBeInstanceOf(Date);

    console.log('Random student data generated successfully');

    // STEP 3: Launch DemoQA website
    await page.goto('https://demoqa.com/automation-practice-form', {
        waitUntil: 'domcontentloaded'
    });

    // STEP 4: Verify registration form
    await expect(page.locator('#firstName')).toBeVisible({
        timeout: 30000
    });

    console.log('Student Registration Form loaded successfully');

    await page.screenshot({
        path: 'screenshots/Q2-02-registration-form.png',
        fullPage: true
    });

    // STEP 5: Enter personal details
    await page.locator('#firstName').fill(student.firstName);
    await page.locator('#lastName').fill(student.lastName);
    await page.locator('#userEmail').fill(student.email);

    // STEP 6: Select gender
    await page.locator('label').filter({
        hasText: new RegExp(`^${student.gender}$`)
    }).click();

    // STEP 7: Enter mobile number
    await page.locator('#userNumber').fill(student.mobile);

    // STEP 8: Validate personal details
    await expect(page.locator('#firstName'))
        .toHaveValue(student.firstName);

    await expect(page.locator('#lastName'))
        .toHaveValue(student.lastName);

    await expect(page.locator('#userEmail'))
        .toHaveValue(student.email);

    await expect(page.locator('#userNumber'))
        .toHaveValue(student.mobile);

    await expect(page.locator('input[name="gender"]:checked'))
        .toHaveValue(student.gender);

    console.log('Personal details entered successfully');

    await page.screenshot({
        path: 'screenshots/Q2-03-personal-details.png',
        fullPage: true
    });

    // STEP 9: Extract Date of Birth
    const dob = student.dateOfBirth;

    const year = dob.getFullYear();
    const month = dob.getMonth();
    const day = dob.getDate();

    // STEP 10: Select Date of Birth
    await page.locator('#dateOfBirthInput').click();

    await page.locator('.react-datepicker__year-select')
        .selectOption(String(year));

    await page.locator('.react-datepicker__month-select')
        .selectOption(String(month));

    await page.locator(
        '.react-datepicker__day:not(.react-datepicker__day--outside-month)'
    ).filter({
        hasText: new RegExp(`^${day}$`)
    }).click();

    // STEP 11: Validate Date of Birth
    const expectedDOB =
        `${String(day).padStart(2, '0')} ` +
        `${dob.toLocaleString('en-US', { month: 'short' })} ` +
        `${year}`;

    await expect(page.locator('#dateOfBirthInput'))
        .toHaveValue(expectedDOB);

    console.log('Date of Birth selected:', expectedDOB);

    await page.screenshot({
        path: 'screenshots/Q2-04-date-of-birth.png',
        fullPage: true
    });

    // STEP 12: Enter and select subject
    const subjectInput = page.locator('#subjectsInput');

    await subjectInput.fill(student.subject);

    await page.getByText(student.subject, {
        exact: true
    }).click();

    await expect(
        page.locator('#subjectsContainer')
    ).toContainText(student.subject);

    console.log('Subject selected:', student.subject);

    // STEP 13: Select randomly generated hobbies
    for (const hobby of student.hobbies) {

        const hobbyLabel = page.locator('label').filter({
            hasText: new RegExp(`^${hobby}$`)
        });

        await hobbyLabel.click();

        const checkboxId = await hobbyLabel.getAttribute('for');

        await expect(
            page.locator(`#${checkboxId}`)
        ).toBeChecked();

        console.log('Hobby selected:', hobby);
    }

    await page.screenshot({
        path: 'screenshots/Q2-05-subjects-and-hobbies.png',
        fullPage: true
    });

    // STEP 14: Enter current address
    await page.locator('#currentAddress')
        .fill(student.address);

    await expect(page.locator('#currentAddress'))
        .toHaveValue(student.address);

    console.log('Address entered successfully');

    // STEP 15: Select state
    await page.locator('#state').scrollIntoViewIfNeeded();

    await page.locator('#state').click();

    await page.getByText(student.state, {
        exact: true
    }).click();

    await expect(page.locator('#state'))
        .toContainText(student.state);

    console.log('State selected:', student.state);

    // STEP 16: Select city
    await page.locator('#city').click();

    await page.getByText(student.city, {
        exact: true
    }).click();

    await expect(page.locator('#city'))
        .toContainText(student.city);

    console.log('City selected:', student.city);

    // STEP 17: Capture completed registration form
    await page.screenshot({
        path: 'screenshots/Q2-06-completed-form.png',
        fullPage: true
    });

    console.log('All registration details entered successfully');

    await page.waitForTimeout(3000);

    // STEP 18: Submit registration form
    const submitButton = page.locator('#submit');

    await submitButton.scrollIntoViewIfNeeded();
    await submitButton.click();

    console.log('Registration form submitted');

    // STEP 19: Verify successful registration
    const confirmationModal = page.locator('.modal-content');

    await expect(confirmationModal).toBeVisible({
        timeout: 15000
    });

    await expect(
        page.locator('#example-modal-sizes-title-lg')
    ).toHaveText('Thanks for submitting the form');

    console.log('Registration confirmation displayed successfully');

    // STEP 20: Validate submitted student name
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Student Name'
        })
    ).toContainText(`${student.firstName} ${student.lastName}`);

    // Validate email
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Student Email'
        })
    ).toContainText(student.email);

    // Validate gender
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Gender'
        })
    ).toContainText(student.gender);

    // Validate mobile
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Mobile'
        })
    ).toContainText(student.mobile);

    // Validate Date of Birth
    const confirmationDOB =
        `${String(day).padStart(2, '0')} ` +
        `${dob.toLocaleString('en-US', { month: 'long' })},${year}`;

    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Date of Birth'
        })
    ).toContainText(confirmationDOB);

    // Validate subject
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Subjects'
        })
    ).toContainText(student.subject);

    // Validate hobbies
    for (const hobby of student.hobbies) {

        await expect(
            confirmationModal.getByRole('row').filter({
                hasText: 'Hobbies'
            })
        ).toContainText(hobby);
    }

    // Validate address
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'Address'
        })
    ).toContainText(student.address);

    // Validate state and city
    await expect(
        confirmationModal.getByRole('row').filter({
            hasText: 'State and City'
        })
    ).toContainText(`${student.state} ${student.city}`);

    console.log('All submitted student details verified successfully');

    // STEP 21: Capture final confirmation screenshot
await page.waitForTimeout(1500);

await page.screenshot({
    path: 'screenshots/Q2-07-registration-success.png',
    fullPage: true
});
    console.log('======================================');
    console.log('STUDENT REGISTRATION TEST PASSED');
    console.log('All Faker generated data validated');
    console.log('Screenshots captured successfully');
    console.log('======================================');

    // Keep browser visible for final inspection
    await page.waitForTimeout(8000);

});
