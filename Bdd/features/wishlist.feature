@wishlist
Feature: Product Wishlist

  Scenario: Add a product to the wishlist
    Given the customer opens the Demo Web Shop
    When the customer opens a product for wishlist
    And the customer adds the product to the wishlist
    Then the product should be added successfully
    And the customer should see the product in the wishlist