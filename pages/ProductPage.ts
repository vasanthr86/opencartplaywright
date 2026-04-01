import { Page, Locator, expect} from '@playwright/test';

import class ProductPage{
    private readonly page: Page;

    // Locators using CSS selectors
private readonly txtQuantity: Locator
private readonly btnAddToCart: Locator;
    private readonly cnfMsg: Locator;
    private readonly btnItems: Locator;
    private readonly lnkViewCart: Locator;

    constructor(page:Page){
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtQuantity = page.locator()



    }


}