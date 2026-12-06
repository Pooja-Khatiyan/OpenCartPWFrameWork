import { Locator, Page } from "@playwright/test";

export class BasePage {
    protected readonly page: Page;

    //common locator across all pages
    protected readonly logo: Locator;
    protected readonly searchBox: Locator;
    protected readonly searchIcon: Locator;
    protected readonly footerLinks: Locator;
    protected readonly currency: Locator;
    protected readonly cartButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.logo = page.getByAltText('naveenopencart');
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchIcon = page.locator('div#search button');
        this.footerLinks = page.locator('footer a');
        this.currency = page.locator('#form-currency');
        this.cartButton = page.locator('div#cart button');
    }

    //commom functions/action

    async isLogoVisible(): Promise<boolean> {
        return await this.logo.isVisible();
    }
    async isSearchBoxVisible(): Promise<boolean> {
        return await this.searchBox.isVisible();
    }

    async isCurrencyVisible(): Promise<boolean> {
        return await this.currency.isVisible();
    }

    async getPageFootersCount(): Promise<number> {
        return await this.footerLinks.count();
    }

    async getPageFooters(): Promise<string[]> {
        return await this.footerLinks.allInnerTexts();
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    getPageUrl(): string {
        return this.page.url();
    }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('load');
    }

    async takeScreenshot(name: string) {
        await this.page.screenshot({
            fullPage: true,
            path: `report/screenshot/${name}.png`
        });
    }
}