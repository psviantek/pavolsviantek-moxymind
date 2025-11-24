import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import {CheckoutOverviewPage} from "../pages/CheckoutOverviewPage";
import { CartPage } from "../pages/CartPage";
import { ItemCards } from "../pages/ItemData"
import { CartBadgeCounts, expectedSummary } from "../pages/Constants";
import { CartItems } from "../pages/CartItems";
import { CheckoutPage } from "../pages/CheckoutPage";
import { CheckoutUsers } from '../pages/CheckoutUser';


/**
 * Validates the full purchase process: adding items, removing items, navigating between
 * cart and checkout pages, filling user details, reviewing the order, canceling, and 
 * finally completing the checkout. Ensures that cart state, item details, summary values,
 * and confirmation steps behave consistently across the entire flow.
 */
test("Order checkout", async ({ page }) => {

    // Navigate to Login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

    // Log in with default credentials
    await loginPage.logIn();

    // Add item to the cart from inventory page
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCartFromInventoryPage(ItemCards.fleeceJacket.itemName);

    // Navigate to cart
    const cartPage = new CartPage(page);
    await cartPage.navigateToCartPage();

    // Validate item placed in the cart
    await cartPage.validateCartItems([
        CartItems.fleeceJacket,
    ]);

    // Remove item from the cart
    await cartPage.removeItemFromCart(ItemCards.fleeceJacket.itemName);

    // Validate empty cart page details
    await cartPage.validateCartPageDetails(CartBadgeCounts.EMPTY);

    // Navigate back to inventory - Continue shopping button
    await cartPage.navigateBackToInventoryPage();

    // Add 2 items to the cart from inventory page
    await inventoryPage.addItemToCartFromInventoryPage(ItemCards.fleeceJacket.itemName);
    await inventoryPage.addItemToCartFromInventoryPage(ItemCards.labsBackpack.itemName);

    // Navigate to cart
    await cartPage.navigateToCartPage();

    // Validate all cart page details
    await cartPage.validateCartPageDetails(CartBadgeCounts.TWO_ITEMS);

    // Validate items placed in the cart
    await cartPage.validateCartItems([
        CartItems.fleeceJacket,
        CartItems.labsBackpack,
    ]);

    // Continue to the Checkout page
    await cartPage.checkoutOrderButton();

    // Hit cancel
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.cancelCheckout();

    // Validate all cart page details again after coming back from checkout page
    await cartPage.validateCartPageDetails(CartBadgeCounts.TWO_ITEMS);

    // Validate items placed in the cart again after coming back from checkout page
    await cartPage.validateCartItems([
        CartItems.fleeceJacket,
        CartItems.labsBackpack,
    ]);

    // Continue to the Checkout page
    await cartPage.checkoutOrderButton();

    //  Validate all checkout page details
    await checkoutPage.validateCheckoutPageDetails(CartBadgeCounts.TWO_ITEMS);

    // Fill out credentials
    await checkoutPage.fillCheckoutForm(CheckoutUsers.defaultUser);

    // Continue with the order to the next step - Checkout Overview Page
    await checkoutPage.continueCheckout();

    // Validate all checkout overview page details
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.validateCheckoutOverviewPageDetails(expectedSummary);  

    // Click cancel order
    await checkoutOverviewPage.cancelOrder();

    // Validate values on inventory page
    await inventoryPage.validateInventoryPageDetails(CartBadgeCounts.TWO_ITEMS);

    // Navigate back to cart
    await cartPage.navigateToCartPage();

    // Continue to the Checkout page
    await cartPage.checkoutOrderButton();

    //  Validate all checkout page details
    await checkoutPage.validateCheckoutPageDetails(CartBadgeCounts.TWO_ITEMS);

    // Fill out credentials
    await checkoutPage.fillCheckoutForm(CheckoutUsers.defaultUser);

    // Continue with the order to the next step - Checkout Overview Page
    await checkoutPage.continueCheckout();

    // Validate all checkout overview page details
    await checkoutOverviewPage.validateCheckoutOverviewPageDetails(expectedSummary);  

    // Finish order
    await checkoutOverviewPage.finishOrder();

    // Validate completed order
    await checkoutOverviewPage.validateOrderCompleted();
});