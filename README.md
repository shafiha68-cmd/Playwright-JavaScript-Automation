# Playwright Automation – Module 4

## Q1: End-to-end e-commerce automation using POM

Application: https://automationteststore.com/ (educational demo; no real orders or payments).

### Setup
Install Node.js and Git. From the project root:

```bash
npm ci
npx playwright install chromium
```
If package-lock.json is absent, use `npm install` instead.

### Run Q1
```bash
npx playwright test tests/q1-ecommerce.spec.js --project=chromium --headed --reporter=html
npx playwright show-report
```
Remove `page.pause()` for unattended execution.

### Project structure
```text
pages/                 # HomePage, ProductPage, CartPage, CheckoutPage
test-data/             # checkout-data.js
tests/                 # q1-ecommerce.spec.js and other assignment tests
screenshots/           # execution evidence
playwright.config.js
package.json
package-lock.json
```

### Scenario and result
Search for Skinsheen Bronzer Stick ($29.50), add two units, update to three, complete guest checkout, validate shipping ($2.00) and total ($90.50), confirm the demo order and assert the success heading.

Recorded result (8 December 2026): one Chromium test passed, zero failed.

### Evidence
See `screenshots/` for homepage, product, cart, guest checkout, confirmation and order success images. See `docs/` for the assignment report if copied there.

### Debugging
- Ambiguous checkout links: use `a.top.menu_checkout:visible` and assert uniqueness.
- Region selection: avoid unnecessary country changes, wait for the region option and verify selection before submitting.

Q2 and Q3 are pending; update this README after completing them.


---

## Q2: Student Registration using Faker Library

### Application Under Test

https://demoqa.com/automation-practice-form

### Technologies Used

- Playwright
- JavaScript
- Node.js
- Faker.js
- Playwright HTML Reporter
- GitHub Actions

### Test Scenarios

- Generate random student test data using Faker.
- Launch and verify the student registration form.
- Enter first name, last name, email and mobile number.
- Select gender and date of birth.
- Select subject and multiple hobbies.
- Enter address, state and city.
- Submit the registration form.
- Validate the submitted student details.
- Capture screenshots for execution evidence.

### Install Faker Library

```bash
npm install --save-dev @faker-js/faker
```

### Execute Q2 Test

```bash
npx playwright test tests/q2-faker-registration.spec.js --project=chromium --headed --reporter=html
```

### View HTML Report

```bash
npx playwright show-report
```

### Execution Results

| Metric | Result |
|---|---|
| Total Tests | 1 |
| Passed | 1 |
| Failed | 0 |
| Pass Percentage | 100% |
| Browser | Chromium |
| Test Duration | 16.4 seconds |
| Status | PASSED |

### Registration Success Evidence

![Registration Success](screenshots/Q2-07-registration-success.png)

### HTML Report Evidence

![HTML Report](screenshots/Q2-08-html-report.png)

### Documentation

- [Q2 Word Documentation](docs/Module_4_Q2_Faker_Registration.docx)
- [Q2 PDF Documentation](docs/Module_4_Q2_Faker_Registration.pdf)

### Conclusion

Successfully automated the student registration form using 
Playwright and Faker-generated dynamic test data. All submitted
student details were validated using Playwright assertions.

