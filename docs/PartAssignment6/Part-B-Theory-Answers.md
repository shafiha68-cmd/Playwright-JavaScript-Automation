# PART ASSIGNMENT 6

## API Testing, CI/CD and AI-Assisted Automation

## PART B - SHORT ANSWER QUESTIONS

Total Questions: 16
Total Marks: 8

## Task 2 - Version Control and Git

### Q2. What is the purpose of Version Control System (VCS)?

A Version Control System tracks and manages changes
made to source code over time.

It allows developers and testers to maintain version
history, restore previous versions, collaborate with
team members and manage code changes efficiently.

Example: Git.

### Q3. Which Git command is used to save staged changes into the local repository?

The git commit command saves staged changes into
the local Git repository.

Example:

git commit -m "Add API automation test"

Each commit creates a recorded version of the changes.

## Task 3 - GitHub and Collaboration

### Q4. What is the purpose of a remote repository in GitHub?

A remote repository stores project source code on
GitHub and enables collaboration between team members.

It provides centralized access, version history,
code reviews, backup and CI/CD integration.

### Q5. Which Git command is used to upload local commits to a remote repository?

The git push command uploads local commits to
a remote repository.

Example:

git push origin main

This pushes local commits to the main branch
of the remote repository named origin.

## Task 4 - Jenkins and CI/CD

### Q6. What is Jenkins used for in automation testing?

Jenkins is an open-source automation server used
to implement Continuous Integration and
Continuous Delivery pipelines.

It can automatically build applications, execute
automation test scripts and generate test reports
whenever source code changes.

For example, Jenkins can execute Playwright tests
after a developer commits new code.

### Q7. What is the purpose of a webhook in a CI/CD pipeline?

A webhook sends an automated HTTP notification
from one application to another when an event occurs.

For example, GitHub can notify Jenkins when code
is pushed to a repository.

Jenkins can then automatically trigger the
automation testing pipeline.

## Task 5 - GitHub Actions

### Q8. Differentiate between Git and GitHub.

Git:

- Distributed version control system.
- Tracks source code changes.
- Supports local commits and branches.
- Can work without internet connectivity.

GitHub:

- Cloud-based Git repository hosting platform.
- Supports team collaboration and pull requests.
- Provides code review and issue tracking.
- Supports CI/CD through GitHub Actions.

Additional evaluation point:

GitHub Actions workflow files are stored in:

.github/workflows/

### Q9. Explain the purpose of git push and git pull.

git push:

Uploads local commits to a remote repository.

Example:

git push origin main

git pull:

Fetches changes from a remote repository and
integrates them into the current local branch.

Example:

git pull origin main

Additional evaluation point:

GitHub Actions workflow YAML files define triggers,
jobs, runners and execution steps for automated
builds, testing and deployment.

## Task 6 - API Testing Basics

### Q10. What is a GET Request?

GET is an HTTP method used to retrieve information
from an API server.

GET requests are intended to retrieve resources
without modifying them.

Example:

GET /booking/1

A successful GET request commonly returns
HTTP status code 200 OK.

### Q11. What is a POST Request?

POST is an HTTP method used to submit data to
a server for processing or resource creation.

Example:

POST /booking

A JSON request body can contain booking details.

A successful POST request may return HTTP 200 OK
or HTTP 201 Created, depending on the API design.

HTTP 201 Created indicates that a new resource
has been successfully created.

The Restful Booker POST booking endpoint used
in this assignment returns HTTP 200 OK.

## Task 7 - API Authentication and Network Interception

### Q12. What is the purpose of a Bearer Token in API authentication?

A Bearer Token is an access token sent with an
API request to authorize access to protected resources.

It is normally passed in the Authorization header.

Example:

Authorization: Bearer <access_token>

The server validates the token before allowing
access to the requested resource.

Tokens should be stored securely and must not
be hardcoded or committed to GitHub.

### Q13. What is the purpose of page.route() in Playwright?

The page.route() method intercepts network requests
made by a browser page.

It allows testers to:

- Monitor matching network requests.
- Modify requests.
- Mock API responses.
- Block unwanted network requests.
- Simulate API failures.

Example:

await page.route('**/api/products', async route => {
    await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
            { id: 1, name: 'Test Product' }
        ])
    });
});

This example returns a mocked API response without
depending on the actual backend service.

## Task 8 - AI and Prompt Engineering

### Q14. What is Prompt Engineering?

Prompt Engineering is the process of designing
clear and structured instructions for AI systems
to generate accurate and relevant responses.

In automation testing, it helps generate test
cases, test scripts, test data and documentation.

Example prompt:

Generate a Playwright JavaScript test that sends
a POST booking request using Faker and Luxon,
validates HTTP status 200 and compares all
response fields against the request body.

### Q15. Why should AI-generated test code be reviewed before using it in automation?

AI-generated test code should be reviewed because
it may contain incorrect locators, invalid syntax,
inaccurate assertions, security issues or
incorrect assumptions about application behaviour.

Human review ensures that the generated code is:

- Accurate and reliable.
- Secure and maintainable.
- Aligned with business requirements.
- Suitable for the actual application.

The generated code must also be executed and
validated before being integrated into the framework.

## Task 9 - AI-Assisted Automation

### Q16. What is the purpose of GitHub Copilot in software development or test automation?

GitHub Copilot is an AI-assisted coding tool
that helps developers and testers write code.

It can assist with:

- Generating automation test scripts.
- Suggesting code completions.
- Explaining existing code.
- Identifying possible coding issues.
- Creating test cases and documentation.

The generated suggestions must be reviewed and
validated by the tester.

### Q17. What is MCP (Model Context Protocol), and how does it help AI tools interact with external tools or systems?

Model Context Protocol (MCP) is an open protocol
that standardizes communication between AI
applications and external tools or data sources.

It allows AI applications to discover and use
supported tools, resources and prompts through
MCP servers.

For example, an AI application connected to a
Playwright MCP server can interact with a browser
to inspect web pages and perform supported
browser automation actions.

MCP helps integrate AI applications with external
systems through a standardized interface.

Access permissions and security controls must
be respected when using external tools.

## Conclusion

This assignment demonstrates foundational knowledge
of Git, GitHub, Jenkins, CI/CD, API testing,
authentication, network interception, prompt
engineering, GitHub Copilot and MCP.

The practical API automation task was successfully
executed using Playwright, Faker and Luxon.

Local execution result: 1 passed.
Execution duration: 1.7 seconds.
All API validations passed successfully.
GitHub Actions verification: Pending.

