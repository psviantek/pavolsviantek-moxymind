import { expect, Locator, Page } from "@playwright/test";
import { UrlPatterns, Selectors, CartTexts } from './Constants';
import { BasePage } from "././BasePage";
import { CartItemModel } from '../models/../pages/models/CartItemModel';

export class CartPage extends BasePage {

    readonly cartIcon: Locator;
    readonly cartTitle: Locator;
    readonly qtyLabel: Locator;
    readonly descLabel: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;
    readonly cartItems: Locator;
    readonly cartItemQt = Selectors.CART_ITEM_QTY;
    readonly cartItemName = Selectors.CART_ITEM_NAME;
    readonly cartItemDesc = Selectors.CART_ITEM_DESC;
    readonly cartItemPrice = Selectors.CART_ITEM_PRICE;
    readonly cartItemRemoveButton = Selectors.CART_ITEM_REMOVE_BUTTON;;

    constructor(page: Page) {
        super(page);
        this.cartIcon = page.locator(Selectors.CART_ICON);
        this.cartTitle = page.locator(Selectors.CART_TITLE);
        this.qtyLabel = page.locator(Selectors.CART_QTY_LABEL);
        this.descLabel = page.locator(Selectors.CART_DESC_LABEL);
        this.continueShoppingButton = page.locator(Selectors.CONTINUE_SHOPPING_BUTTON);
        this.checkoutButton = page.locator(Selectors.CHECKOUT_BUTTON);
        this.cartItems = page.locator(Selectors.CART_ITEM);
    }

    /**
     * Get item by name
     * @param name 
     * @returns 
     */
    getCartItemByName(name: string): Locator {
        return this.cartItems.filter({ hasText: name });
    }

    /**
     * Get remove button by the item name - each item has its own remove button
     * @param name 
     * @returns 
     */
    getRemoveButtonForCartItem(name: string): Locator {
        return this.getCartItemByName(name).locator(this.cartItemRemoveButton);
    }

    /**
     * Navigate to shopping cart page
     */
    async navigateToCartPage() {
        await this.cartIcon.click();
        await expect(this.page).toHaveURL(UrlPatterns.CART);
    }

    /**
     * Validate labels on the page
     */
    async validateLabels(): Promise<void> {
        await expect(this.cartTitle).toHaveText(CartTexts.TITLE);
        await expect(this.qtyLabel).toBeVisible();
        await expect(this.qtyLabel).toHaveText(CartTexts.QTY_LABEL);
        await expect(this.descLabel).toBeVisible();
        await expect(this.descLabel).toHaveText(CartTexts.DESC_LABEL);
    }

    /**
     * Validate presence of the buttons
     */
    async validateButtons(): Promise<void> {
        await expect(this.continueShoppingButton).toBeVisible();
        await expect(this.checkoutButton).toBeVisible();
    }

    /**
     * Validate page details - labels, buttons, badge count
     * @param expectedCount 
     */
    async validateCartPageDetails(expectedCount: number): Promise<void> {
        await this.validateLabels();
        await this.validateButtons();
        await this.validateCartBadgeCount(expectedCount);
    }

    /**
     * Validate single item within the cart
     * @param item 
     * @param expected 
     */
    async validateSingleCartItem(item: Locator, expected: CartItemModel): Promise<void> {
        await expect(item.locator(this.cartItemQt)).toHaveText(expected.qty);
        await expect(item.locator(this.cartItemName)).toHaveText(expected.name);
        await expect(item.locator(this.cartItemDesc)).toContainText(expected.desc);
        await expect(item.locator(this.cartItemPrice)).toHaveText(expected.price);
        await expect(item.locator(this.cartItemRemoveButton)).toBeVisible();
    }

    /**
     * Validate all items within the cart
     * @param expectedItems 
     */
    async validateCartItems(expectedItems: CartItemModel[]): Promise<void> {
        const count = await this.cartItems.count();
        expect(count).toBe(expectedItems.length);

        for (let i = 0; i < count; i++) {
            const item = this.cartItems.nth(i);
            const expected = expectedItems[i];

            await this.validateSingleCartItem(item, expected);
        }
    }

    /**
    * Remove item from the cart page by item name
    */
    async removeItemFromCart(name: string): Promise<void> {
        const removeButton = this.getRemoveButtonForCartItem(name);
        await removeButton.click();
    }

    /**
     * Navigate back to inventory page from cart - continue shopping button
     */
    async navigateBackToInventoryPage(): Promise<void> {
        await expect(this.continueShoppingButton).toBeVisible();
        await this.continueShoppingButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.INVENTORY);
    }

    /**
     * Click on checkout button to continue with an order
     */
    async checkoutOrderButton(): Promise<void> {
        await this.checkoutButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.CHECKOUT);
    }
}
