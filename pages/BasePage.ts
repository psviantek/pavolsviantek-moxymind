import { expect, Locator, Page } from "@playwright/test";
import { Selectors } from "./Constants";

export class BasePage {

    readonly page: Page;
    readonly cartBadge: Locator;

    constructor(page: Page,) {
        this.page = page;
        this.cartBadge = page.locator(Selectors.CART_BADGE);
    }

    /**
     * Validate displayed cart badge count change
     * @param count 
     */
    async validateCartBadgeCount(count: number) {
        const actualBadgeCount = await this.getBadgeCount();
        expect(actualBadgeCount).toBe(count);
    }

    /**
     * Get cart badge actual count - number displayed within the badge
     * @returns 
     */
    async getBadgeCount(): Promise<number> {
        if (await this.cartBadge.count() === 0) return 0;
        const text = (await this.cartBadge.textContent())?.trim() ?? '0';
        const count = parseInt(text, 10);
        return Number.isNaN(count) ? 0 : count;
    }
}