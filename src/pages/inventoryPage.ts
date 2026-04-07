import { Locator, Page } from "@playwright/test";

export class Inventory{

    constructor(private page:Page){}

     inventoryTitle:Locator = this.page.locator('.title');
     

}