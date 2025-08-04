import { useState, useEffect } from 'react'
import './App.css'
import CartPage from './Components/CartPage';
import ProductPage from './Components/ProductPage';
import AuthPage from './Components/AuthPage';
import OrderHistoryPage from './Components/OrderHistoryPage';
import { useCartStore } from './Stores/CartStore';
import { useProductStore } from './Stores/ProductStore';
import Navbar from './Components/Navbar'
import { Button } from "@/components/ui/button"

import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom"
import OrderHistory from './Components/OrderHistoryPage';

//------------------------------------------------------------------------------------------------------------------------------------------------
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

function App() {
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const cartItems = useCartStore(state => state.cartItems);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <Navbar />
      <Routes >
        <Route path="/" element={
          <div>
            <h1>Welcome to my Shop</h1>
            <ProductPage />
          </div>
        } />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<AuthPage />} />
         <Route path = "/orders" element = { <OrderHistoryPage /> } />
      </Routes>
    </>
  );
}

export default App;
