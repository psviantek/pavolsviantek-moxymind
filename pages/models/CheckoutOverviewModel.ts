import { CartItemModel } from './CartItemModel';

export interface CheckoutOverviewModel {
  items: CartItemModel[];
  subtotal: string;
  tax: string;
  total: string;
}