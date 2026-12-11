# Part Assignment 6 - API Testing, CI/CD and AI

## Overview

This assignment demonstrates API automation using
Playwright JavaScript, dynamic test data generation,
CI/CD concepts and AI-assisted automation.

## Technologies Used

- Playwright 1.65.2
- JavaScript
- Node.js
- Faker 10.6.0
- Luxon 3.7.2
- Git and GitHub
- GitHub Actions

## Task 1 - Dynamic POST API Automation

API Endpoint:

https://restful-booker.herokuapp.com/booking

HTTP Method: POST

Expected Status Code: 200 OK

### Test Coverage

- Dynamic first name and last name using Faker
- Random booking price between 100 and 10000
- Dynamic check-in date using Luxon
- Checkout date calculated as check-in plus one day
- JSON request body generation
- HTTP status code validation
- Booking ID validation
- Response body field validations
- Request and response report attachments

## Execution Command

    npx playwright test pa6-api-booking.spec.js --project=chromium --workers=1 --reporter=html

## Execution Results

| Metric | Result |
|---|---|
| Total Tests | 1 |
| Passed | 1 |
| Failed | 0 |
| Duration | 1.7 seconds |
| API Validations | Passed |

## Tasks 2 to 9 - Theory

- Version Control and Git
- GitHub and Collaboration
- Jenkins and CI/CD
- GitHub Actions
- API Testing Fundamentals
- API Authentication
- Network Interception
- Prompt Engineering
- GitHub Copilot
- Model Context Protocol (MCP)

## Project Files

- [API Automation Script](tests/pa6-api-booking.spec.js)
- [Theory Answers](docs/PartAssignment6/Part-B-Theory-Answers.md)
- [Word Documentation](docs/PartAssignment6/Part_Assignment_6_Final_Report.docx)
- [PDF Documentation](docs/PartAssignment6/Part_Assignment_6_Final_Report.pdf)
- [Execution Screenshots](screenshots/PartAssignment6/)
- [HTML Execution Report](reports/PartAssignment6/Task1/index.html)

## View Preserved HTML Report

    npx playwright show-report reports/PartAssignment6/Task1

## Known Limitations

- Restful Booker was selected because the assignment
  did not specify an API base URL.
- The public API depends on external service availability.
- Nine npm dependency vulnerabilities require review.
- GitHub Actions verification is pending.

## Conclusion

The practical API automation test passed successfully
with all assertions verified. All 16 theoretical
questions have been answered and documented.

