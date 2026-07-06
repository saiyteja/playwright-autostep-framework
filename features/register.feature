Feature: User Registration

  @smoke
  Scenario: Register a new user successfully
    Given the user is on the home page
    When the user clicks on the signup button
    And the user enters "teja" and "teja@email.com"
    And clicks on the Register button
    Then the user should be registered successfully