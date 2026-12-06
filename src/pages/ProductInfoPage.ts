import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductInfoPage extends BasePage {
    private readonly header: Locator;
    private readonly productImg: Locator;
    private readonly productMetaData: Locator;
    private readonly productPricing: Locator;
    private readonly qty: Locator;
    private readonly addToCart: Locator;
    private readonly successMsg: Locator;
    private readonly map: Map<string, string | number>;


    constructor(page: Page) {
        super(page);
        this.header = page.getByRole('heading', { level: 1 });
        this.productImg = page.locator('ul.thumbnails a img');
        this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
        this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li');
        this.qty = page.getByRole('textbox', { name: 'Qty' });
        this.addToCart = page.getByRole('button', { name: 'Add to Cart' });
        this.successMsg = page.locator('div.alert.alert-success.alert-dismissible');
        this.map = new Map<string, string | number>;
    }

    async getProductHeader(): Promise<string> {
        return await this.header.innerText();
    }
    /**
     * 
     * @returns this method is returning the actual product data : header ,image, metadata, pricing data
     */
    async getProductInfo(): Promise<Map<string, string | number>> {
        this.map.set('ProductHeader', await this.getProductHeader());
        this.map.set('ProductImage', await this.getProductImgCount());
        await this.getProductMetaData();
        await this.getProductPrice();
        return this.map;
    }

    async getProductImgCount(): Promise<number> {
        await this.productImg.first().waitFor({ state: 'visible' });
        return await this.productImg.count();
    }

    private async getProductMetaData(): Promise<void> {
        let metaData = await this.productMetaData.allInnerTexts();
        for (let data of metaData) {
            let meta = data.split(':');
            let metaKey = meta[0].trim();
            let metaValue = meta[1].trim();
            this.map.set(metaKey, metaValue);
        }
    }

    private async getProductPrice(): Promise<void> {
        let priceData = await this.productPricing.allInnerTexts();
        let productPrice = priceData[0].trim();
        let extraTaxPrice = priceData[1].split(':')[1].trim();
        this.map.set('ProductPrice', productPrice);
        this.map.set('ExTaxPrice', extraTaxPrice);
    }

    async addProductToCart(count: string): Promise<void> {
        await this.qty.first().waitFor({ state: 'visible' });
        await this.qty.fill(count);
        await this.addToCart.click();
    }

    async isSuccessMsgVisible(): Promise<boolean> {
        await this.successMsg.first().waitFor({ state: 'visible' });
        return await this.successMsg.isVisible();
    }

    async getSuccessMsgText(): Promise<string> {
        await this.successMsg.first().waitFor({ state: 'visible' });
        const text = await this.successMsg.first().innerText();
        const cleaned = text.replace('×', '').trim();
        console.log('success text: ', cleaned);
        return cleaned;
    }
}