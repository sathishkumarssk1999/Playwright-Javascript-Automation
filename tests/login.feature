Feature: Login functionality

  Scenario: Display error message on invalid login
    Given I navigate to the OrangeHRM login page
    When I enter username "Admin" and password "Admin123"
    And I click the login button
    Then I should see an error message "Invalid credentials"
