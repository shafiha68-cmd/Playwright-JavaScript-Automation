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
