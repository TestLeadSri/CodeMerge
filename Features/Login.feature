Feature: Orange HRM login - Tester Update

  Scenario: Valid Login
    Given open the firefox browser
    And Navigate to the url
    When Enter the username "srilatha"
    And Enter the Password "srilatha"
    And click on login
    Then Verify Welcome Page
    When Click on logout
