import {LoginPage} from "../pages/loginPage"
import { Inventory } from "../pages/inventoryPage"
import {Given, When, Then} from "@cucumber/cucumber"
import { expect } from "@playwright/test"

let inventoryPage :Inventory
let loginpage:LoginPage

Given("user is on the login page", async function(){
    loginpage = new LoginPage(this.page);
    inventoryPage = new Inventory(this.page);
    await loginpage.navigate();
});

When("user login with valid {string} and {string}", async function (username, password){
    await loginpage.loginCredentials(username, password);
});

Then("user should see inventory page correctly", async function(){
    await expect(inventoryPage.inventoryTitle).toHaveText("Products");
})


