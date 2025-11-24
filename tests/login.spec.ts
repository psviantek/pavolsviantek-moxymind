import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { EnvKeys, ErrorMessages } from "../pages/Constants";


/**
 * Verifies that the login functionality works correctly.
 * - Login is required to access any features in the app.
 * - If login fails, users are blocked from using the system entirely.
 * - Certain user types (e.g.: locked-out ) must trigger correct
 *   error messages and be handled gracefully.
 */
test("Logs in and logs out with the standard user", async ({ page }) => {

    // Navigate to Login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

    // Log in with given credentials
    await loginPage.loginWithCredentials(
        process.env[EnvKeys.STANDARD_USER]!,
        process.env[EnvKeys.INCORRECT_PASSWORD]!
    );

    // Validate error message
    await loginPage.validateErrorMessage(ErrorMessages.LOGIN_FAILED)

    // Log in with default credentials
    await loginPage.logIn();

    // Log out
    await loginPage.logOut();

});

test("Logs in with locked-out user", async ({ page }) => {

    // Navigate to Login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

    // Log in with given credentials
    await loginPage.loginWithCredentials(
        process.env[EnvKeys.LOCKED_OUT_USER]!,
        process.env[EnvKeys.STANDARD_PASSWORD]!
    );

    // Validate error message
    await loginPage.validateErrorMessage(ErrorMessages.LOCKED_OUT)

});
