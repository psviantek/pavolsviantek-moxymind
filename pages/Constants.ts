import { CartItems } from "./CartItems";
import { CheckoutOverviewModel } from "./models/CheckoutOverviewModel";

/**
 * Selectors used in the application
 */
export enum Selectors {
  USERNAME_INPUT = '[data-test="username"]',
  PASSWORD_INPUT = '[data-test="password"]',
  LOGIN_BUTTON = '[data-test="login-button"]',
  BURGER_MENU_BUTTON = '#react-burger-menu-btn',
  BURGER_CROSS_BUTTON = '#react-burger-cross-btn',
  LOGOUT_LINK = '#logout_sidebar_link',
  ERROR_MESSAGE_TXT = '[data-test="error"]',
  TITLE = '[data-test="title"]',
  SORT_SELECT = '[data-test="product-sort-container"]',
  INVENTORY_ITEM_CARD = '[data-test="inventory-item"]',
  INVENTORY_ITEM_NAME = '[data-test="inventory-item-name"]',
  INVENTORY_ITEM_PRICE = '[data-test="inventory-item-price"]',
  BACK_BUTTON = '[data-test="back-to-products"]',
  CART_ICON = '[data-test="shopping-cart-link"]',
  CART_BADGE = '.shopping_cart_badge',
  ITEM_DETAILS_NAME = '.inventory_details_name',
  ITEM_DETAILS_DESC = '.inventory_details_desc',
  ITEM_DETAILS_PRICE = '.inventory_details_price',
  ADD_BUTTON_DETAIL = '[data-test="add-to-cart"]',
  ADD_BUTTON_INVENTORY = '[data-test^="add-to-cart-"]',
  REMOVE_BUTTON = '[data-test="remove"]',
  REMOVE_BUTTON_INVENTORY = '[data-test^="remove"]',
  FILTER_DROPDOWN = '[data-test="product-sort-container"]',
  CART_TITLE = '[data-test="title"]',
  CART_QTY_LABEL = '.cart_quantity_label',
  CART_DESC_LABEL = '.cart_desc_label',
  CONTINUE_SHOPPING_BUTTON = '[data-test="continue-shopping"]',
  CHECKOUT_BUTTON = '[data-test="checkout"]',
  CART_ITEM = '.cart_item',
  CART_ITEM_QTY = '.cart_quantity',
  CART_ITEM_NAME = '.inventory_item_name',
  CART_ITEM_DESC = '.inventory_item_desc',
  CART_ITEM_PRICE = '.inventory_item_price',
  CART_ITEM_REMOVE_BUTTON = 'button[data-test^="remove-"]',
  CHECKOUT_TITLE = '[data-test="title"]',
  CHECKOUT_FIRST_NAME = '[data-test="firstName"]',
  CHECKOUT_LAST_NAME = '[data-test="lastName"]',
  CHECKOUT_POSTAL_CODE = '[data-test="postalCode"]',
  CHECKOUT_CONTINUE_BUTTON = '[data-test="continue"]',
  CHECKOUT_CANCEL_BUTTON = '[data-test="cancel"]',
  OVERVIEW_TITLE = '[data-test="title"]',
  OVERVIEW_ITEM = '.cart_item',
  OVERVIEW_ITEM_QTY = '.cart_quantity',
  OVERVIEW_ITEM_NAME = '.inventory_item_name',
  OVERVIEW_ITEM_DESC = '.inventory_item_desc',
  OVERVIEW_ITEM_PRICE = '.inventory_item_price',
  OVERVIEW_SUBTOTAL = '.summary_subtotal_label',
  OVERVIEW_TAX = '.summary_tax_label',
  OVERVIEW_TOTAL = '.summary_total_label',
  OVERVIEW_FINISH_BUTTON = '[data-test="finish"]',
  OVERVIEW_CANCEL_BUTTON = '[data-test="cancel"]',
  OVERVIEW_COMPLETE_HEADER = '[data-test="complete-header"]'
}

/**
* Environment variable keys
*/
export enum EnvKeys {
  STANDARD_USER = 'STANDARD_USER',
  LOCKED_OUT_USER = 'LOCKED_OUT_USER',
  STANDARD_PASSWORD = 'STANDARD_PASSWORD',
  INCORRECT_PASSWORD = 'INCORRECT_PASSWORD'
}

/**
 * Error messages
 */
export enum ErrorMessages {
  LOCKED_OUT = 'Epic sadface: Sorry, this user has been locked out.',
  LOGIN_FAILED = 'Epic sadface: Username and password do not match any user in this service',
}

/**
 * Sorting types
 */
export enum SortType {
  NAME = "name",
  PRICE = "price",
};

/**
 * Sorting directions
 */
export enum SortDirection {
  ASC = "asc",
  DESC = "desc",
};

/**
 * Labels and texts througout thre pages
 */
export enum InventoryTexts{
  TITLE = "Products",
}
export enum CartTexts {
  TITLE = 'Your Cart',
  QTY_LABEL = 'QTY',
  DESC_LABEL = 'Description',
}

export enum CheckoutTexts{
  TITLE = "Checkout: Your Information",
}

export enum OverviewTexts {
  TITLE = "Checkout: Overview",
  COMPLETE = "Thank you for your order!",
}

/**
 * URLs and routes used throughout the application
 */
export const UrlPatterns = {
  LOGIN: '/',
  INVENTORY: /.*inventory.html/,
  HOME: /www.saucedemo.com/,
  CART: /.*cart.html/,
  CHECKOUT: /.*checkout-step-one.html/,
  SUMMARY: /.*checkout-step-two.html/,
} as const;

/**
 * Cart Badge counts
 */
export const CartBadgeCounts = {
  ONE_ITEM: 1,
  TWO_ITEMS: 2,
  EMPTY: 0,
} as const;

/**
 * Sorting options
 */
export const FilterOptions = {
  NAME_ASCENDING: "az",
  NAME_DESCENDING: "za",
  PRICE_ASCENDING: "lohi",
  PRICE_DESCENDING: "hilo",
} as const;

/**
 * Summary page expected details
 */
export const expectedSummary: CheckoutOverviewModel = {
  items: [CartItems.fleeceJacket, CartItems.labsBackpack],
  subtotal: 'Item total: $79.98',
  tax: 'Tax: $6.40',
  total: 'Total: $86.38',
} as const;