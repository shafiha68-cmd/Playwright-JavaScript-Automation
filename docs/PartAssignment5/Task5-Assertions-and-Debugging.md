# Task 5 - Assertions and Debugging in Playwright

## 1. What are Assertions?

Assertions are used to verify whether the actual application
behaviour matches the expected result.

Playwright provides auto-retrying web assertions that wait
for an expected condition within the assertion timeout.

Assertions help identify application defects and validate
functional requirements.

## 2. Hard Assertions

A hard assertion stops the execution of the current test
when the assertion fails.

Example:

await expect(page.locator('#AccountFrm_firstname'))
    .toHaveValue('Sibi');

If the actual value does not match the expected value,
the assertion fails and subsequent test statements
are not executed.

## 3. Soft Assertions

A soft assertion records the failure but allows the
remaining test statements to execute.

Example:

await expect.soft(page.locator('#AccountFrm_firstname'))
    .toHaveValue('Sibi');

await expect.soft(page.locator('#AccountFrm_lastname'))
    .toHaveValue('Kumar');

console.log('Both fields have been verified');

Even though execution continues, the test is marked
as failed if any soft assertion fails.

## 4. Hard Assertions vs Soft Assertions

Hard Assertions:

- Stop the current test when an assertion fails.
- Suitable for critical application validations.
- Prevent dependent steps from executing after failure.

Soft Assertions:

- Allow subsequent test statements to execute.
- Suitable for validating multiple independent fields.
- Help collect multiple validation failures.
- The final test result is failed if any assertion fails.

## 5. Debugging Methods in Playwright

### 5.1 page.pause()

The page.pause() method temporarily pauses execution
and allows the tester to inspect the application.

Example:

await page.pause();

It is useful for inspecting locators and application
behaviour during headed execution.

### 5.2 Playwright Inspector

Playwright Inspector is a graphical debugging tool.

It provides:

- Step-by-step test execution.
- Locator inspection.
- Element highlighting.
- Actionability logs.
- Resume and pause execution controls.

### 5.3 Debug Mode

Command:

npx playwright test pa5-json-registration.spec.js --debug

Debug mode opens Playwright Inspector and allows
the tester to execute automation steps individually.

### 5.4 Headed Mode

Command:

npx playwright test pa5-json-registration.spec.js --headed

Headed mode displays the browser during test execution.

It helps testers visually observe navigation,
form filling, button clicks and application behaviour.

### 5.5 Trace Viewer

Command:

npx playwright test pa5-json-registration.spec.js --trace on

Trace Viewer provides:

- Action execution history.
- Browser screenshots.
- DOM snapshots.
- Network activity.
- Error information.
- Execution timelines.

### 5.6 UI Mode

Command:

npx playwright test --ui

UI mode provides an interactive interface to execute,
inspect and debug Playwright tests.

### 5.7 Screenshot Capture

Example:

await page.screenshot({
    path: 'screenshots/debug.png',
    fullPage: true
});

Screenshots provide visual evidence of application behaviour.

### 5.8 Console Logging

Example:

console.log('Registration fields verified successfully');

Console logging helps identify execution flow,
test data and intermediate results.

## 6. Conclusion

Hard and soft assertions help validate application behaviour.

Playwright debugging tools help identify automation failures,
inspect application elements and troubleshoot issues.

Using appropriate assertions and debugging methods improves
automation reliability and maintainability.
