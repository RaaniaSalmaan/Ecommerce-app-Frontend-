import { create } from 'zustand'
type Category = {
    name: string;
};

type Product = {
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

type ProdcutStore = {
    products: Product[],
    fetchProducts: () => void;
}
export const useProductStore = create<ProdcutStore>((set) => ({
    products: [],
    fetchProducts: async () => {
        const res = await fetch('http://localhost:8080/products');
        const data = await res.json();
        console.log(data);
        set({ products: data });
    },
}));