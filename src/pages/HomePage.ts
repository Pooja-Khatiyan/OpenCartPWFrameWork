import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    private readonly logoutLink: Locator;
    private readonly impHeader: Locator;
    // private readonly search: Locator;
    // private readonly searchIcon: Locator;


    constructor(page: Page) {
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.impHeader = page.getByRole('heading', { level: 2 });
        //we will call it from base page
        // this.search = page.getByRole('textbox', { name: 'Search' }); 
        // this.searchIcon = page.locator('div#search button');
    }

    async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isLogoutLinkExist(): Promise<boolean> {
        return await this.logoutLink.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.impHeader.allInnerTexts();
    }

    async doSearch(searchKey: string): Promise<void> {
        await this.searchBox.fill(searchKey);
        console.log(`search key is : ${searchKey}`);
        await this.searchIcon.click();
    }
}