import { expect, Locator, Page } from "@playwright/test";
import { ItemCardModel } from "./models/ItemCardModel";
import { UrlPatterns, Selectors, SortType, SortDirection, InventoryTexts } from './Constants';
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {

    readonly inventoryItemCard: Locator;
    readonly backButton: Locator;
    readonly addButtonDetail: Locator;
    readonly addButtonInventory: Locator;
    readonly removeButton: Locator;
    readonly removeButtonInventory: Locator;
    readonly filterDropdown: Locator;
    readonly inventoryItemName: Locator;
    readonly inventoryItemPrice: Locator;
    readonly itemDetailsName: Locator;
    readonly itemDetailsDesc: Locator;
    readonly itemDetailsPrice: Locator;
    readonly inventoryTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.inventoryItemCard = page.locator(Selectors.INVENTORY_ITEM_CARD);
        this.inventoryItemName = page.locator(Selectors.INVENTORY_ITEM_NAME);
        this.inventoryItemPrice = page.locator(Selectors.INVENTORY_ITEM_PRICE);
        this.inventoryTitle = page.locator(Selectors.TITLE);
        this.backButton = page.locator(Selectors.BACK_BUTTON);
        this.addButtonDetail = page.locator(Selectors.ADD_BUTTON_DETAIL);
        this.addButtonInventory = page.locator(Selectors.ADD_BUTTON_INVENTORY);
        this.removeButton = page.locator(Selectors.REMOVE_BUTTON);
        this.removeButtonInventory = page.locator(Selectors.REMOVE_BUTTON_INVENTORY);
        this.filterDropdown = page.locator(Selectors.FILTER_DROPDOWN);
        this.itemDetailsName = page.locator(Selectors.ITEM_DETAILS_NAME);
        this.itemDetailsDesc = page.locator(Selectors.ITEM_DETAILS_DESC);
        this.itemDetailsPrice = page.locator(Selectors.ITEM_DETAILS_PRICE);
    }

    /**
     * Get item by given name
     * @param name 
     * @returns 
     */
    getItemByName(name: string): Locator {
        return this.inventoryItemName.filter({ hasText: name });
    }

    /**
     * Get the whole card with the given item name
     * @param name 
     * @returns 
     */
    getItemCard(name: string): Locator {
        return this.inventoryItemCard.filter({ hasText: name });
    }

    /**
     * Get add button for an item on inventory page by item name
     * @param name 
     * @returns 
     */
    getAddButtonForItem(name: string) {
        return this.getItemCard(name).locator(this.addButtonInventory);
    }

    /**
     * Get remove button for an item on inventory page by item name
     * @param name 
     * @returns 
     */
    getRemoveButtonForItem(name: string) {
        return this.getItemCard(name).locator(this.removeButtonInventory);
    }

    /**
     * Select item by given name
     * @param name 
     */
    async selectItem(name: string) {
        const item = this.getItemByName(name);
        await item.waitFor({ state: "visible" });
        await item.click();
    }

    /**
     * Validate values on the item card
     * @param detail 
     */
    async validateValuesOnItemCard(detail: ItemCardModel): Promise<void> {
        await expect(this.itemDetailsName).toHaveText(detail.itemName);
        await expect(this.itemDetailsDesc).toContainText(detail.itemDesc);
        await expect(this.itemDetailsPrice).toHaveText(detail.itemPrice);
    }

    /**
     * Navigate to Inventory page
     */
    async navigateBackToInventoryPage() {
        await this.backButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.INVENTORY);
    }

    /**
     * Add item into the cart
     */
    async addItemToCart() {
        await this.addButtonDetail.click();
    }

    /**
     * Add item into the cart from inventory page by item name
     * @param itemName 
     */
    async addItemToCartFromInventoryPage(itemName: string): Promise<void> {
        const addToCartButton = this.getAddButtonForItem(itemName);
        await addToCartButton.click();
    }

    /**
     * Remove item from the cart
     */
    async removeItemFromCart() {
        await this.removeButton.click();
    }

    /**
     * Remove item from the cart from inventory page by item name
     * @param itemName 
     */
    async removeItemFromCartFromInventoryPage(itemName: string): Promise<void> {
        const removeFromoCartButton = this.getRemoveButtonForItem(itemName);
        await removeFromoCartButton.click();
    }

    /**
     * Validate changes on the item detail page after an item is added to
     * or removed from the cart.
     * The "Add to cart" button toggles to "Remove" and vice versa.
     * Cart badge count changes as well
     * @param expectedCount 
     * @param removeButtonVisible True or False
     */
    async validateChangesOnItemDetail(expectedCount: number, removeButtonVisible: boolean) {
        if (removeButtonVisible) {
            await expect(this.removeButton).toBeVisible();
        } else {
            await expect(this.addButtonDetail).toBeVisible();
        }

        await this.validateCartBadgeCount(expectedCount);
    }

    async validateLabels(): Promise<void> {
        await expect(this.inventoryTitle).toHaveText(InventoryTexts.TITLE);
    }

    async validateInventoryPageDetails(expectedCount: number): Promise<void> {
        await this.validateLabels();
        await this.validateCartBadgeCount(expectedCount);
    }

    /**
     * Use filter dropdown to sort items by given parameter
     * @param options 
     */
    async sortByParameter(options: string) {
        await this.filterDropdown.click();
        await this.filterDropdown.selectOption(options);
    }

    /**
     * Get all items by name on the inventory page
     * @returns 
     */
    async getAllItemNames(): Promise<string[]> {
        const texts = await this.inventoryItemName.allTextContents();
        return texts.map((t) => t.trim());
    }

    /**
     * Get all items by price on the inventory page
     * @returns 
     */
    async getAllItemPrices(): Promise<number[]> {
        const texts = await this.inventoryItemPrice.allTextContents();
        return texts.map((t) => Number.parseFloat(t.replace("$", "").trim()));
    }

    /**
     * Compare expected sorting with actual sorting
     * @param by SortType.NAME or SortType.PRICE
     * @param direction SortDirection.ASC or SortDirection.DESC
     */
    async expectSorted(
        by: SortType.NAME | SortType.PRICE,
        direction: SortDirection.ASC | SortDirection.DESC
    ): Promise<void> {
        let values: (string | number)[] = [];

        if (by === SortType.NAME) {
            values = await this.getAllItemNames();
        } else if (by === SortType.PRICE) {
            values = await this.getAllItemPrices();
        }

        const sorted = [...values];

        // Sorting:
        if (by === SortType.NAME) {
            sorted.sort((a, b) =>
                direction === SortDirection.ASC
                    ? (a as string).localeCompare(b as string)
                    : (b as string).localeCompare(a as string)
            );
        } else if (by === SortType.PRICE) {
            sorted.sort((a, b) =>
                direction === SortDirection.ASC
                    ? (a as number) - (b as number)
                    : (b as number) - (a as number)
            );
        }

        expect(values).toEqual(sorted);
    }
}