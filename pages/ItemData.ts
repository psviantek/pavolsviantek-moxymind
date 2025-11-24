import { ItemCardModel } from "./models/ItemCardModel";

export const ItemCards: Record<string, ItemCardModel> = {
    boltTShirt: {
        itemName: 'Sauce Labs Bolt T-Shirt',
        itemPrice: '$15.99',
        itemDesc: /testing superhero | red bolt/i,
    },
    bikeLight: {
        itemName: 'Sauce Labs Bike Light',
        itemPrice: '$9.99',
        itemDesc: /red | bike/i,
    },
    fleeceJacket: {
        itemName: 'Sauce Labs Fleece Jacket',
        itemPrice: '$49.99',
        itemDesc: /fleece jacket | relaxing outdoors/i,
    },
    labsBackpack: {
        itemName: 'Sauce Labs Backpack',
        itemPrice: '$29.99',
        itemDesc: /uncompromising | unequaled/i,
    },
}; 