import { test, expect } from '../src/fixtures/pagefixtures';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
})

test('home page title test', async ({ homePage }) => {
    let homePageTitle = await homePage.getPageTitle();
    console.log('home page title is :', homePageTitle);
    expect(homePageTitle).toBe('My Account');
})

test('is logout link exist test', async ({ homePage }) => {
    let logoutLinkflag = await homePage.isLogoutLinkExist();
    expect(logoutLinkflag).toBeTruthy();
})

test('home page imp header test', async ({ homePage }) => {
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

test('Verify logo exist on home page test', async ({ basePage }) => {
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('footer exist on home page test', async ({ basePage }) => {
    let footerCount = await basePage.getPageFootersCount();
    console.log('footer count is :', footerCount);
    expect(footerCount).toBe(16);
})
