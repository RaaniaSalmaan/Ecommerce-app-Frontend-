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

type CartItem = Product & { quantity: number };

type CartStore = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  removeFromCart: (productId: number) => void;
};

export const useCartStore = create<CartStore>((set) => ({
  cartItems: [],
  addToCart: (product) => set((state) => {
    const existingitem = state.cartItems.find(item => item.id === product.id);
    if (existingitem) {
      const updatedCart = state.cartItems.map(item => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      return { cartItems: updatedCart }
    } else {
      const newItem = { ...product, quantity: 1 };
      return { cartItems: [...state.cartItems, newItem] }
    }
  }),

  increaseQuantity: (id: number) => {
    set((state) => {
      const updatedCart = state.cartItems.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      });
      return { cartItems: updatedCart };
    });
  },

  decreaseQuantity: (id: number) => {
    set((state) => {
      const updatedCart = state.cartItems.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        } else {
          return item;
        }
      }).filter((item) => item.quantity > 0);
      return { cartItems: updatedCart };
    });
  },

  removeFromCart: (id: number) => {
    set((state) => {
      const filteredCart = state.cartItems.filter((item) => item.id !== id);
      return { cartItems: filteredCart };
    });
  },
}));
