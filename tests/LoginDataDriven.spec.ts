import { test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { HomePage } from '../pages/HomePage';
import { TestConfig } from '../test.config';
import { DataProvider } from '../utils/dataProvider';

// Load Json test date from logindata
const jsonPath = "testdata/logindata.json";
const jsonTestData = DataProvider.getTestDataFromJson(jsonPath);

for (const data of jsonTestData )
{
    test(`Login Test With Json Data: ${data.testName} @adtadriven`, async({page})=>{
    

        const config = new TestConfig();
        await page.goto(config.appUrl);

        const homePage = new HomePage(page);
        homePage.clickMyAccount();
        homePage.clickLogin();

        const loginPage = new LoginPage(page);
        await loginPage.login(data.email, data.password );

        if(data.expected.toLowerCase() === 'success')
        {
            const myAccountPage = new MyAccountPage(page);
            const isLoggedIn = await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();
        }
        else
        {
            const errorMessage = await loginPage.getloginErrorMessage();
            expect(errorMessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

        }





    })


}


const csvPath = "testdata/logindata.csv";
const csvTestData = DataProvider.getTestDataFromCsv(csvPath);


for(const data of csvTestData)
{
   test.only(`Login Test with CSV Data: ${data.testName} @datadriven`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appUrl);    // getting appURL from test.config.ts file

        const homePage = new HomePage(page);
        await homePage.clickMyAccount();
        await homePage.clickLogin();

        const loginPage = new LoginPage(page);
        await loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase()==='success')
        {
            
            const myAccountPage = new MyAccountPage(page);
            const isLoggedIn = await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();

        }
        else{
            const errorMessage=await loginPage.getloginErrorMessage();
            expect(errorMessage).toBe(' Warning: No match for E-Mail Address and/or Password.');
            //expect(errorMessage).toContain('Warning: No match');    
        }
    })

}