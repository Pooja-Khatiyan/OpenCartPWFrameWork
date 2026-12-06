import { test, expect } from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.EMAIL!, process.env.PASSWORD!);
})

test('verify product images count test', async ({ homePage, searchResultPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    let imgCount = await productInfoPage.getProductImgCount();
    expect(imgCount).toBe(4);
})

test('Verify company logo exist on product page test', async ({ productInfoPage }) => {
    expect(await productInfoPage.isLogoVisible()).toBeTruthy();
})
//We can also use destructuring with the BasePage for common functionalities.
test('Verify logo exist on product page test', async ({ basePage }) => {
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('footer exist on product page test', async ({ basePage }) => {
    let footerCount = await basePage.getPageFootersCount();
    console.log('footer count is :', footerCount);
    expect(footerCount).toBe(16);
})

test('verify product Info test', async ({ homePage, searchResultPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log('product detail : ', actualProductInfoMap);
    expect.soft(actualProductInfoMap.get('ProductHeader')).toBe('MacBook Pro');
    expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple');
    expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18');
    expect.soft(actualProductInfoMap.get('Availability')).toBe('Out Of Stock');
    expect.soft(actualProductInfoMap.get('ProductPrice')).toBe('$2,000.00');
    expect.soft(actualProductInfoMap.get('ExTaxPrice')).toBe('$2,000.00');
    expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800');
})


let productData = CsvHelper.readCsv('src/data/productDetail.csv');
for (let row of productData) {
    test(`verify Product Data from csv -${row.productKey}, ${row.productValue}`, async ({ homePage, searchResultPage, productInfoPage }) => {
        await homePage.doSearch('macbook');
        await searchResultPage.selectProduct('MacBook Pro');
        let actualProductInfoMap = await productInfoPage.getProductInfo();
        console.log('product detail : ', actualProductInfoMap);
        expect.soft(actualProductInfoMap.get(row.productKey)).toBe(row.productValue);
    })
}


test('verify product added to cart succesfully ', async ({ productInfoPage, homePage, searchResultPage }) => {
    await homePage.doSearch(process.env.SEARCH_KEY!);
    await searchResultPage.selectProduct(process.env.SELECT_PRODUCT!);
    await productInfoPage.addProductToCart('2');
    let successFlag = await productInfoPage.isSuccessMsgVisible();
    let successMsg = await productInfoPage.getSuccessMsgText();
    expect.soft(successMsg).toBeTruthy();
    expect.soft(successMsg).toContain(`Success: You have added ${process.env.SELECT_PRODUCT!} to your shopping cart!`);
})