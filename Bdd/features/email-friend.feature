@emailfriend
Feature: Email a Product to a Friend

  Scenario: Send product details to a friend using Excel data

    Given a registered customer is available to email a product
    When the customer selects a product to email
    And the customer opens the Email a Friend form
    And the customer enters friend email details from Excel
    And the customer sends the product email
    Then the email success confirmation should be displayed