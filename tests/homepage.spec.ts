import { test, expect } from '@playwright/test';

import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';
let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
    homePage = new HomePage(page);
})

test('home page title test', async () => {
    let homePageTitle = await homePage.getPageTitle();
    console.log('home page title is :', homePageTitle);
    expect(homePageTitle).toBe('My Account');
})

test('is logout link exist test', async () => {
    let logoutLinkflag = await homePage.isLogoutLinkExist();
    expect(logoutLinkflag).toBeTruthy();
})

test('home page imp header test', async () => {
    let allHeader = await homePage.getHomePageHeaders();
    console.log('Home page imp headers ', allHeader);
    expect.soft(allHeader).toHaveLength(4);
    expect.soft(allHeader).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ]);
})
