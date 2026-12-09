@smoke @login
Feature: Customer Login

  Scenario: Login with valid registered credentials
    Given a registered customer is available for login
    When the customer navigates to the login page
    And the customer enters valid login credentials
    And the customer clicks the login button
    Then the customer should be logged in successfully