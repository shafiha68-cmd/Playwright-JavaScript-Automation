@registration @smoke
Feature: User Registration

  Scenario: Register a new user using Excel test data

    Given the user opens the Demo Web Shop application
    When the user navigates to the registration page
    And the user enters registration details from Excel
    And the user submits the registration form
    Then the user should be registered successfully