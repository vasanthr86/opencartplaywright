import { Page, Locator} from '@playwright/test'

export class LoginPage{

private readonly page: Page;

// Locators

private readonly txtEmail: Locator;
private readonly txtPassword: Locator;
private readonly btnlogin: Locator;
private readonly txtErrorMessage: Locator;
// private readonly lnkForgotpassword: Locator;
// private readonly btnContinue: Locator;

constructor (page: Page){
    this.page = page;
        
        // Initialize locators with CSS selectors
    this.txtEmail = page.locator('#input-email');
    this.txtPassword = page.locator('#input-password');
    this.btnlogin = page.locator('input[value="Login"]')
    this.txtErrorMessage = page.locator('.alert.alert-danger.alert-dismissible');


}

/**
     * Sets the email address in the email field
     * @param email - Email address to enter
     */
async setEmail(email: string){

    await this.txtEmail.fill(email);

}
/**
     * Sets the email address in the email field
     * @param password - Email address to enter
     */
async setpassword(password: string){
    await this.txtPassword.fill(password);
}
/**
     * Clicks the login button
     */

async clickLogin(){
    await this.btnlogin.click();
}

 /**
     * Performs complete login action
     * @param email - Email address to enter
     * @param password - Password to enter
     */
async login(email: string, password: string){
    await this.setEmail(email);
    await this.setpassword(password);
    await this.clickLogin();

}

async getloginErrorMessage(): Promise<null | string>{
    return(this.txtErrorMessage.textContent())
}





}