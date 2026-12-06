import { test, expect } from '../src/fixtures/pagefixtures'
import { LoginPage } from '../src/pages/LoginPage';
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
})

test('login page title test', async ({ loginPage }) => {
    const pageTitle = await loginPage.getPageTitle();
    console.log('login page title is : ', pageTitle);
    expect(pageTitle).toBe('Account Login');
})

test('forgot password link exist test', async ({ loginPage }) => {
    let forgotLinkFlag = await loginPage.isForgotPwdLinkExist();
    expect(forgotLinkFlag).toBeTruthy();
})


test('user is able to login to app test', async ({ loginPage, homePage }) => {
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
    expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getPageTitle()).toBe('My Account');
})

//---------------------------- Data driven Approach----------------------------------------//
//1. with fixture all test runs in sequential mode : all test will run 1 by 1 (by taking data from csv)
//in report only one single test is displayed, with lengthy report, if one test break all the below will not be execute
test('login to app using wrong credential with data driven approach test', async ({ loginPage, testData }) => {
    for (let row of testData) {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginAlertDisplayed()).toBeTruthy();
    }
})

//2. second approach of DD without the fixtures run the csv test data directly & run in ller mode
let testData = CsvHelper.readCsv('src/data/loginData.csv');

for (let row of testData) {
    test(`login with incorrect credential - ${row.username} , ${row.password}`, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginAlertDisplayed()).toBeTruthy();
    })
}


let loginTestData = ExcelHelper.readExcel('src/data/openCartTestData.xlsx','login');
//in your system you should have latest MS Excel
//support only xlsx format
for (let row of loginTestData) {
    test(`invalid login test with excel data - ${row.username} , ${row.password}`, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginAlertDisplayed()).toBeTruthy();
    })
}


let loginJsonData = JsonHelper.readJson('src/data/loginData.json');
for (let row of loginJsonData) {
    test(`invalid login test with json data - ${row.username} , ${row.password}`, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginAlertDisplayed()).toBeTruthy();
    })
}