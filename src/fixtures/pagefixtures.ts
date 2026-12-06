import { test as baseTest } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { CsvHelper } from '../utils/CsvHelper';
import { SearchResultPage } from '../pages/SearchResultPage';
import { ProductInfoPage } from '../pages/ProductInfoPage';
import { BasePage } from '../pages/BasePage';

//define types for page fixtures
type pageFixtures = {
    loginPage: LoginPage,
    homePage: HomePage,
    searchResultPage: SearchResultPage,
    productInfoPage: ProductInfoPage,
    basePage: BasePage,
    testData: Record<string, string>[]
};

//extend playwright test object
//use is callback
export let test = baseTest.extend<pageFixtures>({
    // below is arrow functions
    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page);
        await use(homePage);
    },
    searchResultPage: async ({ page }, use) => {
        let searchResultPage = new SearchResultPage(page);
        await use(searchResultPage);
    },
    productInfoPage: async ({ page }, use) => {
        let productInfoPage = new ProductInfoPage(page);
        await use(productInfoPage);
    },
    basePage: async ({ page }, use) => {
        let basePage = new BasePage(page);
        await use(basePage);
    },
    testData: async ({ }, use) => {
        let testData = CsvHelper.readCsv('src/data/loginData.csv');
        await use(testData);
    }
})

export { expect } from '@playwright/test'