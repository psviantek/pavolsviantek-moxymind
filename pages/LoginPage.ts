import { expect, Locator, Page } from "@playwright/test";
import { UrlPatterns, Selectors, EnvKeys } from './Constants';

export class LoginPage {
    private readonly page: Page;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly burgerMenuButton: Locator;
    private readonly burgerCrossButton: Locator;
    private readonly logoutLink: Locator;
    private readonly errorMessageTxt: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator(Selectors.USERNAME_INPUT);
        this.passwordInput = page.locator(Selectors.PASSWORD_INPUT);
        this.loginButton = page.locator(Selectors.LOGIN_BUTTON);
        this.burgerMenuButton = page.locator(Selectors.BURGER_MENU_BUTTON);
        this.burgerCrossButton = page.locator(Selectors.BURGER_CROSS_BUTTON);
        this.logoutLink = page.locator(Selectors.LOGOUT_LINK);
        this.errorMessageTxt = page.locator(Selectors.ERROR_MESSAGE_TXT);
    }

    /**
     * Navigate to login page
     */
    async navigateToLoginPage() {
        await this.page.goto(UrlPatterns.LOGIN);
    }

    /**
     * Log in with default credentials
     */
    async logIn() {
        await this.usernameInput.fill(process.env[EnvKeys.STANDARD_USER]!);
        await this.passwordInput.fill(process.env[EnvKeys.STANDARD_PASSWORD]!);
        await this.loginButton.click();
        await expect(this.page).toHaveURL(UrlPatterns.INVENTORY);
    }

    /**
     * Log in with given credentials
     * @param username 
     * @param password 
     */
    async loginWithCredentials(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /**
     * Log user out
     */
    async logOut() {
        await this.burgerMenuButton.click();
        await this.logoutLink.click();
        await expect(this.page).toHaveURL(UrlPatterns.HOME);
    }

    /**
     * Validate expected erro message with the actual one
     * @param message 
     */
    async validateErrorMessage(message: string) {
        await expect(this.errorMessageTxt).toContainText(message);
    }

    /**
     * Validate burger menu is clickable
     * Open the birger menu and close it afterwards
     */
    async validateBurgerMenu(){
        await this.burgerMenuButton.click();
        await this.burgerCrossButton.click();
    }
}
