import { expect, Locator, Page } from '@playwright/test';
import { Selectors, OverviewTexts } from './Constants';
import { CartItemModel } from '../pages/models/CartItemModel';
import { CheckoutOverviewModel } from './models/CheckoutOverviewModel';

export class CheckoutOverviewPage {
    private readonly page: Page;

    readonly overviewTitle: Locator;
    readonly overviewItems: Locator;
    readonly subtotalLabel: Locator;
    readonly taxLabel: Locator;
    readonly totalLabel: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;
    readonly itemQty = Selectors.OVERVIEW_ITEM_QTY
    readonly itemName = Selectors.OVERVIEW_ITEM_NAME;
    readonly itemDesc = Selectors.OVERVIEW_ITEM_DESC;
    readonly itemPrice = Selectors.OVERVIEW_ITEM_PRICE;
    readonly completeHeader: Locator; 

    constructor(page: Page) {
        this.page = page;

        this.overviewTitle = page.locator(Selectors.OVERVIEW_TITLE);
        this.overviewItems = page.locator(Selectors.OVERVIEW_ITEM);
        this.subtotalLabel = page.locator(Selectors.OVERVIEW_SUBTOTAL);
        this.taxLabel = page.locator(Selectors.OVERVIEW_TAX);
        this.totalLabel = page.locator(Selectors.OVERVIEW_TOTAL);
        this.finishButton = page.locator(Selectors.OVERVIEW_FINISH_BUTTON);
        this.cancelButton = page.locator(Selectors.OVERVIEW_CANCEL_BUTTON);
        this.completeHeader = page.locator(Selectors.OVERVIEW_COMPLETE_HEADER);
    }

    /**
     * Validates the title
     */
    async validateTitle(): Promise<void> {
        await expect(this.overviewTitle).toHaveText(OverviewTexts.TITLE);
    }

    /**
     * Validates a single overview item 
     */
    private async validateSingleOverviewItem(item: Locator, expected: CartItemModel): Promise<void> {
        await expect(item.locator(this.itemQty)).toHaveText(expected.qty);
        await expect(item.locator(this.itemName)).toHaveText(expected.name);
        await expect(item.locator(this.itemDesc)).toContainText(expected.desc);
        await expect(item.locator(this.itemPrice)).toHaveText(expected.price);
    }

    /**
     * Validates all overview line items against expected cart items
     */
    async validateOverviewItems(expectedItems: CartItemModel[]): Promise<void> {
        const count = await this.overviewItems.count();
        expect(count).toBe(expectedItems.length);

        for (let i = 0; i < count; i++) {
            const row = this.overviewItems.nth(i);
            const expected = expectedItems[i];
            await this.validateSingleOverviewItem(row, expected);
        }
    }

    /**
     * Validates the subtotal, tax and total summary
     */
    async validateCheckoutOverviewPageDetails(expected: CheckoutOverviewModel): Promise<void> {
        await this.validateOverviewItems(expected.items);
        await expect(this.subtotalLabel).toContainText(expected.subtotal);
        await expect(this.taxLabel).toContainText(expected.tax);
        await expect(this.totalLabel).toContainText(expected.total);
    }

    /**
     * Validate that order was successfull by displayed text on the screen
     */
    async validateOrderCompleted(){
        await expect(this.completeHeader).toHaveText(OverviewTexts.COMPLETE);
    }

    /**
     * Click on finish button
     */
    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

    /**
     * Click on cancel order button
     */
    async cancelOrder(): Promise<void> {
        await this.cancelButton.click();
    }
}
