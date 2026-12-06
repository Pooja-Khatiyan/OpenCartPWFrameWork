import { test, expect } from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
})
let productData = CsvHelper.readCsv('src/data/product.csv');
for (const row of productData) {
    test(`verify search result count test- ${row.searchKey} , ${row.productName}, ${row.resultCount}`, async ({ homePage, searchResultPage }) => {
        await homePage.doSearch(row.searchKey);
        let productCount = await searchResultPage.getProductSearchResultsCount();
        expect(productCount).toBe(Number(row.resultCount));
    })
}


for (const row of productData) {
    test(`verify user is able to land on the product page test-${row.searchKey} , ${row.productName}`, async ({ homePage, searchResultPage, page }) => {
        await homePage.doSearch(row.searchKey);
        await searchResultPage.selectProduct(row.productName);
        expect(await page.title()).toBe(row.productName);
    })
}