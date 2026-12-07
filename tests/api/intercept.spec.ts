//on web application --> intercept the network call and log them
//** = wildcard -- matched all URLs..

import { test, expect } from '@playwright/test';

//intercept the network call
test('intercept and log request', async ({ page }) => {
    await page.route('**/*', async (route) => {
        console.log(route.request().method(), route.request().url());
        await route.continue();//url1 ->capture ...url2 ->capture
    });
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home');
})

//intercept with mocking
test('mock search data api', async ({ page }) => {
    let fakeProduct = [
        { name: 'Fake MacBook Pro', price: '$566' },
        { name: 'Fake iphone 20', price: '$999' }
    ];

    await page.route('**/index.php?route=product/search&search=macbook', (route) => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeProduct)
        });
    });
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook');
   // await page.pause();

    //to fetch the data of an page
    let fakeJson = await page.evaluate(async () => {
        let fakeRes = await fetch('https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook');
        return fakeRes.json();
    });
    console.log('fake json response', fakeJson);
})
