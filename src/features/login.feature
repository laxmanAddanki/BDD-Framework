Feature: Login Functionality

Scenario Outline: Login with valid credentials
Given user is on the login page
When user login with valid "standard_user" and "secret_sauce"
Then user should see inventory page correctly

