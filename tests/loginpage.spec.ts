import { test, expect } from '@playwright/test';

import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';
let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage = new HomePage(page);
})

test('@smoke login page title test', async () => {
    const pageTitle = await loginPage.getPageTitle();
    console.log('login page title is : ', pageTitle);
    expect(pageTitle).toBe('Account Login');
})

test('@sanity forgot password link exist test', async () => {
    let forgotLinkFlag = await loginPage.isForgotPwdLinkExist();
    expect(forgotLinkFlag).toBeTruthy();
})


test('@smoke user is able to login to app test', async () => {
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
    expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
})