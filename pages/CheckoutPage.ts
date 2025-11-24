import { expect, Locator, Page } from '@playwright/test';
import { CheckoutUserModel } from '../pages/models/CheckoutUserModel';
import { CheckoutTexts, Selectors, UrlPatterns } from './Constants';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage{
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly checkoutTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator(Selectors.CHECKOUT_FIRST_NAME);
        this.lastNameInput = page.locator(Selectors.CHECKOUT_LAST_NAME);
        this.postalCodeInput = page.locator(Selectors.CHECKOUT_POSTAL_CODE);
        this.continueButton = page.locator(Selectors.CHECKOUT_CONTINUE_BUTTON);
        this.cancelButton = page.locator(Selectors.CHECKOUT_CANCEL_BUTTON);
        this.checkoutTitle = page.locator(Selectors.CHECKOUT_TITLE);
    }

    /**
     * Click on cancel button
     */
    async cancelCheckout(): Promise<void> {
        await this.cancelButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.CART);
    }

    /**
     * Fill out mandatory fields on checkout page
     * @param user 
     */
    async fillCheckoutForm(user: CheckoutUserModel): Promise<void> {
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.postalCodeInput.fill(user.postalCode);
    }

    /**
     * Click on continue button
     */
    async continueCheckout(): Promise<void> {
        await this.continueButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.SUMMARY);
    }

    /**
     * Validate page title
     */
    async validateLabels(): Promise<void> {
        await expect(this.checkoutTitle).toHaveText(CheckoutTexts.TITLE);
    }

    /**
     * Validate buttons on the page
     */
    async validateButtons(): Promise<void> {
        await expect(this.continueButton).toBeVisible();
        await expect(this.cancelButton).toBeVisible();
    }

    /**
     * Validate all details on the pgae
     * @param expectedCount 
     */
    async validateCheckoutPageDetails(expectedCount: number): Promise<void> {
        await this.validateLabels();
        await this.validateButtons();
        await this.validateCartBadgeCount(expectedCount);
    }
}