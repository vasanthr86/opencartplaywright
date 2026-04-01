/**
 * Test Case: User Logout
 * 
 * Tags: @master @regression
 * 
 * Steps:
 * 1) Navigate to the application URL
 * 2) Go to Login page from Home page
 * 3) Login with valid credentials
 * 4) Verify 'My Account' page
 * 5) Click on Logout link
 * 6) Click on Continue button
 * 7) Verify user is redirected to Home Page
 */

import {test, expect, ChromiumBrowser } from "@playwright/test"
import { HomePage } from "../pages/HomePage"
import { LoginPage } from "../pages/LoginPage"
import { LogoutPage } from "../pages/LogoutPage"
import { TestConfig } from "../test.config"
import { MyAccountPage } from "../pages/MyAccountPage"


//Declare the Variables

let config: TestConfig;
let myAccountPage: MyAccountPage;
let logoutPage: LogoutPage;
let loginPage: LoginPage;
let homePage: HomePage;


// Setup before each test
test.beforeEach(async  ({page})=>{

  config = new TestConfig(); // Load the test config file
  await page.goto(config.appUrl); // Opent the URL

  // Initiali

  homePage = new HomePage(page);
  loginPage =new LoginPage(page);
  logoutPage = new LogoutPage(page);
  myAccountPage =new MyAccountPage(page);
 
  
})

// Optional cleanup after each test
test.afterEach(async ({page}) =>{

    await page.close(); // Close the browser tab (helps keep tests clean)

})

test(`User logout test @master @regression`, async ({page})=>{
// Step 2: Navigate to Login page

await homePage.clickMyAccount();
await homePage.clickLogin();

//// Step 3: Perform login using valid credentials
await loginPage.login(config.email, config.password);

// Step 4: Verify successful login
expect(await myAccountPage.isMyAccountPageExists).toBeTruthy();

// Step 5: Click Logout, which returns LogoutPage instance
logoutPage = await myAccountPage.clickLogout();

// Step 6: Verify "Continue" button is visible before clicking
expect (await logoutPage.isContinueButtonVisible()).toBe(true);

homePage = await logoutPage.clickContinue();
expect(await homePage.isHomePageExists()).toBe(true);



});