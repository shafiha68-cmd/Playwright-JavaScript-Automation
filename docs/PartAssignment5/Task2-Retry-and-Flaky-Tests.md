# Task 2 - Retry Mechanism and Flaky Test Handling

## 1. What is a Retry Mechanism?

The retry mechanism in Playwright automatically re-executes
a failed test when retries are enabled.

It helps handle temporary failures caused by network issues,
unstable environments and intermittent application behaviour.

Example configuration:

export default defineConfig({
    retries: 2
});

This allows one initial execution and a maximum of two retries.

## 2. What are Flaky Tests?

A flaky test is a test that sometimes passes and sometimes
fails without relevant changes to the application or test code.

Common causes of flaky tests:

- Unstable network connections
- Incorrect synchronization
- Unreliable element locators
- Dynamic web elements
- Shared test data
- Dependency between test cases
- Asynchronous application behaviour
- Unstable testing environments

## 3. How Playwright Handles Flaky Tests

Playwright classifies test results into three categories:

Passed:
The test passes during the first execution.

Flaky:
The test fails initially but passes during a retry.

Failed:
The test fails during the initial execution and all retries.

When a test fails, Playwright discards the worker process
and starts a new worker. If retries are enabled, the failed
test is executed again.

## 4. Benefits of Retry Mechanisms

- Reduces the impact of temporary failures.
- Helps identify intermittent test failures.
- Improves CI pipeline resilience.
- Provides additional evidence for failure analysis.
- Helps distinguish persistent and intermittent failures.

Retries should not be used to hide genuine application defects.
The root cause of flaky tests must always be investigated.

## 5. Practical Execution Command

npx playwright test pa5-json-registration.spec.js --project=chromium --headed --retries=2 --reporter=html

## Conclusion

Playwright retry mechanisms improve test execution resilience
and help identify flaky tests while maintaining visibility
of persistent failures.
