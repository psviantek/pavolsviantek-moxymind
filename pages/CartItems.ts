import { CartItemModel } from "./models/CartItemModel";

export const CartItems: Record<string, CartItemModel> = {
    boltTShirt: {
        name: 'Sauce Labs Bolt T-Shirt',
        qty: '1',
        price: '$15.99',
        desc: /testing superhero|red bolt/i,
    },
    bikeLight: {
        name: 'Sauce Labs Bike Light',
        qty: '1',
        price: '$9.99',
        desc: /red|bike/i,
    },
    fleeceJacket: {
        name: 'Sauce Labs Fleece Jacket',
        qty: '1',
        price: '$49.99',
        desc: /fleece jacket|relaxing outdoors/i,
    },
    labsBackpack: {
        name: 'Sauce Labs Backpack',
        qty: '1',
        price: '$29.99',
        desc: /uncompromising|unequaled/i,
    },
};