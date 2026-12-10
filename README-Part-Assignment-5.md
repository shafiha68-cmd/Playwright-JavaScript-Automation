# Part Assignment 5 - Playwright Test Framework

## Overview

This assignment demonstrates data-driven testing, retry
mechanisms, tagged test execution, Excel data handling,
assertions and debugging using Playwright and JavaScript.

## Technologies Used

- Playwright
- JavaScript
- Node.js
- ExcelJS
- Visual Studio Code
- Git and GitHub
- GitHub Actions

## Task 1 - JSON Data-Driven Testing

Read registration data from a JSON file and populate
six registration fields in Automation Test Store.

All six field values are verified using Playwright assertions.

Status: Passed

## Task 2 - Retry Mechanism and Flaky Tests

Implemented retry configuration using --retries=2.

The test passed on the first attempt.
No additional retry was required.

Status: Completed

## Task 3 - Smoke, Regression and Sanity Testing

Application: https://practice.qabrains.com/ecommerce/login

- Smoke: Valid login
- Regression: Invalid password
- Sanity: Empty email validation

Implemented test.describe(), test.beforeEach()
and tagged test execution.

Status: 3 Passed

## Task 4 - Excel Data Reading

Created and read Obsqura Testing.xlsx using ExcelJS.

Worksheet: Sheet1

Implemented eachRow() and eachCell() methods.

A sample workbook was generated because the original
workbook was not supplied.

Status: Completed

## Task 5 - Assertions and Debugging

Documented hard assertions, soft assertions,
Playwright Inspector, Trace Viewer and debugging methods.

Status: Completed

## Execution Commands

### Install Dependencies

npm ci

npx playwright install

### JSON Registration

npx playwright test pa5-json-registration.spec.js --project=chromium --headed

### Smoke Testing

npx playwright test pa5-login-tags.spec.js --grep "@smoke" --project=chromium --headed

### Regression Testing

npx playwright test pa5-login-tags.spec.js --grep "@regression" --project=chromium --headed

### Sanity Testing

npx playwright test pa5-login-tags.spec.js --grep "@sanity" --project=chromium --headed

### Excel Data Reading

node scripts/PartAssignment5/create-excel.cjs

node scripts/PartAssignment5/read-excel.cjs

### Debugging

npx playwright test pa5-json-registration.spec.js --project=chromium --debug

### Consolidated Execution

npx playwright test pa5-json-registration.spec.js pa5-login-tags.spec.js --project=chromium --headed --workers=1 --reporter=html

## Final Execution Summary

| Test Scenario | Result |
|---|---|
| JSON Registration | Passed |
| Smoke Testing | Passed |
| Regression Testing | Passed |
| Sanity Testing | Passed |
| Total | 4 Passed |

## Execution Evidence

- [Screenshots](screenshots/PartAssignment5)
- [HTML Reports](reports/PartAssignment5)
- [Test Data](test-data/PartAssignment5)
- [ExcelJS Scripts](scripts/PartAssignment5)

## Documentation

- [Word Report](docs/PartAssignment5/Part_Assignment_5_Final_Report.docx)
- [PDF Report](docs/PartAssignment5/Part_Assignment_5_Final_Report.pdf)
- [Retry and Flaky Tests](docs/PartAssignment5/Task2-Retry-and-Flaky-Tests.md)
- [Assertions and Debugging](docs/PartAssignment5/Task5-Assertions-and-Debugging.md)

## Conclusion

All five assignment tasks have been completed.
Four Playwright automation tests passed during local execution.
GitHub Actions verification is pending.
