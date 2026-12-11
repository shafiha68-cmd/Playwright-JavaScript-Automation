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


---

## Module 4 - Q3: Cucumber BDD Automation

### Project Overview

Automated Demo Web Shop functionalities using Playwright,
JavaScript, Cucumber BDD, Page Object Model and Excel-driven
test data.

### Technologies Used

- JavaScript
- Node.js
- Playwright
- Cucumber.js
- Gherkin
- Page Object Model (POM)
- XLSX - Excel Data Integration
- Git and GitHub
- GitHub Actions

### Automated Scenarios

| Scenario | Status |
|---|---|
| Customer Registration | Passed |
| Customer Login | Passed |
| Add Product to Wishlist | Failed / Blocked |
| Email a Friend | Passed |

### BDD Folder Structure

```text
Bdd/
├── features/
├── pages/
├── step-definitions/
├── support/
├── test-data/
│   └── TestData.xlsx
├── reports/
└── cucumber.cjs
```

### Installation

```bash
npm install
npx playwright install
```

### Individual Scenario Execution

```bash
npx cucumber-js --config Bdd/cucumber.cjs --tags "@registration"

npx cucumber-js --config Bdd/cucumber.cjs --tags "@login"

npx cucumber-js --config Bdd/cucumber.cjs --tags "@wishlist"

npx cucumber-js --config Bdd/cucumber.cjs --tags "@emailfriend"
```

### Sequential Execution

```bash
npx cucumber-js --config Bdd/cucumber.cjs --parallel 0
```

### Parallel Execution

```bash
npx cucumber-js --config Bdd/cucumber.cjs --parallel 2
```

### Execution Results

| Parameter | Sequential | Parallel |
|---|---:|---:|
| Total Scenarios | 4 | 4 |
| Passed | 3 | 3 |
| Failed | 1 | 1 |
| Total Steps | 29 | 29 |
| Passed Steps | 26 | 26 |
| Failed Steps | 1 | 1 |
| Skipped Steps | 2 | 2 |
| Pass Percentage | 75% | 75% |
| Duration | 87.210s | 35.774s |

Parallel execution reduced the observed execution time
by approximately 59%, saving 51.436 seconds.

### Known Application Limitation

The Add to Wishlist button was unavailable on the tested
product pages during manual and automated verification.

Products tested:

- 14.1-inch Laptop
- Computing and Internet
- Blue Jeans

The behaviour was observed in guest and authenticated
sessions across the tested products.

The automation failed with an element-not-found error
after waiting for 15000 milliseconds.

The scenario remains blocked because the behaviour may
be an intentional application configuration.

The failure has been retained for transparent reporting
and has not been artificially marked as passed.

### Test Reports

- [Sequential HTML Report](Bdd/reports/sequential-report.html)
- [Sequential JSON Report](Bdd/reports/sequential-report.json)
- [Parallel HTML Report](Bdd/reports/parallel-report.html)
- [Parallel JSON Report](Bdd/reports/parallel-report.json)

### Execution Evidence

![Sequential Execution](screenshots/Q3-17-sequential-execution.png)

![Parallel Execution](screenshots/Q3-19-parallel-execution.png)

![Registration Success](screenshots/Q3-05-registration-success.png)

![Login Success](screenshots/Q3-04-login-success.png)

![Email a Friend Success](screenshots/Q3-14-email-friend-success.png)

### Assignment Documentation

- [Word Documentation](docs/Module_4_Q3_Cucumber_BDD.docx)
- [PDF Documentation](docs/Module_4_Q3_Cucumber_BDD.pdf)

### Conclusion

The framework demonstrates BDD automation, reusable page
objects, Excel-driven testing, tagged execution, sequential
and parallel execution, screenshot capture, report generation
and transparent failure analysis.



### CI/CD Integration

The project contains two independent GitHub Actions workflows:

- playwright.yml - Playwright test execution
- cucumber.yml - Cucumber BDD test execution

The Cucumber workflow executes Registration, Login and
Email a Friend scenarios using two parallel workers.

The known blocked Wishlist scenario is executed separately
as a non-blocking test.

Its actual execution outcome is retained in the Cucumber
reports and GitHub Actions job summary.

HTML reports, JSON reports and screenshots are uploaded
as GitHub Actions artifacts with 30-day retention.

@'

## Part Assignment 4 - Playwright Automation

### Automated Scenarios

- Flight search and purchase
- SauceDemo login and logout
- Empty login validation
- Email-only validation
- Password-only validation
- Unregistered email and invalid password validation

### Local Execution Results

- Total Tests: 6
- Passed: 6
- Failed: 0
- Skipped: 0
- Pass Percentage: 100%
- Browser: Chromium
- Execution Duration: 9.2 seconds

### Execution Command

npx playwright test flightPurchase.spec.js loginLogout.spec.js loginValidation.spec.js --project=chromium --headed --workers=1 --reporter=html

### Submission Evidence

- JavaScript automation scripts
- Word and PDF execution reports
- Screenshot evidence
- Preserved HTML report
- Failure analysis and debugging documentation

### Documentation

- [Detailed README](README-Part-Assignment-4.md)
- [PDF Report](docs/Part_Assignment_4_Execution_Report.pdf)
- [Word Report](docs/Part_Assignment_4_Execution_Report.docx)

### Known Limitation

The invalid credentials scenario validates an unregistered
email address. A registered email with an incorrect password
has not been separately verified.



---

## Part Assignment 5 - Playwright Test Framework

### Topics Covered

- JSON Data-Driven Testing
- Retry Mechanism and Flaky Tests
- Smoke, Regression and Sanity Testing
- ExcelJS Data Reading
- Hard and Soft Assertions
- Playwright Debugging

### Execution Summary

- Total Playwright Tests: 4
- Passed: 4
- Failed: 0
- ExcelJS Execution: Completed
- GitHub Actions: Pending verification

### Documentation

- [Detailed README](README-Part-Assignment-5.md)
- [PDF Report](docs/PartAssignment5/Part_Assignment_5_Final_Report.pdf)
- [Word Report](docs/PartAssignment5/Part_Assignment_5_Final_Report.docx)
- [Execution Screenshots](screenshots/PartAssignment5)
- [HTML Reports](reports/PartAssignment5)


---

## Part Assignment 6 - API Testing, CI/CD and AI

### Practical Implementation

- Dynamic POST API automation using Playwright
- Faker-based random test data generation
- Luxon-based dynamic booking dates
- HTTP status and response body assertions
- API request and response report attachments

### Execution Results

| Metric | Result |
|---|---|
| Total Tests | 1 |
| Passed | 1 |
| Failed | 0 |
| Duration | 1.7 seconds |

### Documentation

- [Detailed README](README-Part-Assignment-6.md)
- [Theory Answers](docs/PartAssignment6/Part-B-Theory-Answers.md)
- [Word Report](docs/PartAssignment6/Part_Assignment_6_Final_Report.docx)
- [PDF Report](docs/PartAssignment6/Part_Assignment_6_Final_Report.pdf)
- [Screenshots](screenshots/PartAssignment6/)
- [HTML Report](reports/PartAssignment6/Task1/index.html)

### Additional Knowledge Covered

Git, GitHub, Jenkins, CI/CD, GitHub Actions,
API Authentication, Network Interception,
Prompt Engineering, GitHub Copilot and MCP.

