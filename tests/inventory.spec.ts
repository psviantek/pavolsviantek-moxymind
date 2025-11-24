import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { ItemCards } from "../pages/ItemData"
import { CartBadgeCounts, FilterOptions, SortDirection, SortType } from "../pages/Constants";



/**
 * This test verifies the core shopping workflow:
 * - Users must be able to view product details before making a purchase.
 * - Adding and removing items must update the cart badge.
 * - Item detail pages must show correct name, description, price etc.
 * - The user must be able to navigate between inventory and detail pages.
 * - Ensures the "Add to cart" / "Remove" button states toggle correctly.
 * If any of these fail, customers cannot complete a purchase.
 */
test("Add and remove item, validate item details", async ({ page }) => {

    // Navigate to Login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

    // Log in with default credentials
    await loginPage.logIn();

    // Validate values on inventory page
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.validateInventoryPageDetails(CartBadgeCounts.EMPTY);

    // Get item and click on it
    await inventoryPage.selectItem(ItemCards.boltTShirt.itemName);

    // Validate values on item page
    await inventoryPage.validateValuesOnItemCard(ItemCards.boltTShirt);

    // Validate Burger menu is available and clickable
    await loginPage.validateBurgerMenu();

    // Navigate back to inventory page
    await inventoryPage.navigateBackToInventoryPage();

    // Validate values on inventory page
    await inventoryPage.validateInventoryPageDetails(CartBadgeCounts.ONE_ITEM);

    // Get item and click on it
    await inventoryPage.selectItem(ItemCards.bikeLight.itemName);

    // Validate values on item page
    await inventoryPage.validateValuesOnItemCard(ItemCards.bikeLight);

    // Add item to the shopping cart 
    await inventoryPage.addItemToCart();

    // Validate changes on item detail page 
    await inventoryPage.validateChangesOnItemDetail(CartBadgeCounts.ONE_ITEM, true);

    // Remove item from the cart
    await inventoryPage.removeItemFromCart();

    // Validate changes on item detail page
    await inventoryPage.validateChangesOnItemDetail(CartBadgeCounts.EMPTY, false);

    // Navigate back to inventory page
    await inventoryPage.navigateBackToInventoryPage();

    // Add 2 items to the cart from inventory page
    await inventoryPage.addItemToCartFromInventoryPage(ItemCards.bikeLight.itemName);
    await inventoryPage.addItemToCartFromInventoryPage(ItemCards.boltTShirt.itemName);

    // Validate cart badge count
    await inventoryPage.validateCartBadgeCount(CartBadgeCounts.TWO_ITEMS);

    // Remove one item from the cart from inventory page
    await inventoryPage.removeItemFromCartFromInventoryPage(ItemCards.boltTShirt.itemName);

    // Validate cart badge count
    await inventoryPage.validateCartBadgeCount(CartBadgeCounts.ONE_ITEM);
});


/**
 * `Item sorting directly impacts product discoverability:
 * - Users rely on sorting (Name/Price, Asc/Desc) to quickly find the right products.
 * - Sorting issues can hide products.
 * - Validating sorting ensures data is rendered in the correct order for given criteria.
 */
test("Items sorting", async ({ page }) => {

    // Navigate to Login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

    // Log in with default credentials
    await loginPage.logIn();

    // Sort items by Name, Descending
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortByParameter(FilterOptions.NAME_DESCENDING);

    // Validate items sorting by Name, Descending
    await inventoryPage.expectSorted(SortType.NAME, SortDirection.DESC);

    // Sort items by Name, Ascending
    await inventoryPage.sortByParameter(FilterOptions.NAME_ASCENDING);

    // Validate items sorting by Name, Ascending
    await inventoryPage.expectSorted(SortType.NAME, SortDirection.ASC);

    // Sort items by Price, Descending
    await inventoryPage.sortByParameter(FilterOptions.PRICE_DESCENDING);

    // Validate items sorting by Price, Descending
    await inventoryPage.expectSorted(SortType.PRICE, SortDirection.DESC);

    // Sort items by Price, Ascending
    await inventoryPage.sortByParameter(FilterOptions.PRICE_ASCENDING);

    // Validate items sorting by Price, Ascending
    await inventoryPage.expectSorted(SortType.PRICE, SortDirection.ASC);
});
