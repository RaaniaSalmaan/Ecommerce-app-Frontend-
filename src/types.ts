export type Category = {
    name: string;
};

export type Product = {
    id: number;
    name: string;
    price: number;
    category: Category;
    quantity: number;
    totalPrice: number;
    shop: {
        name: string;
        shopid: number;
    };
};
export type CartItem = Product & { quantity: number };