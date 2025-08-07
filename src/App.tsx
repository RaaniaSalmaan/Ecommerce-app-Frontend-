import { useEffect } from 'react'
import './App.css'
import CartPage from './Components/CartPage';
import LogoutPage from './Components/Logoutpage';
import ProductPage from './Components/ProductPage';
import AuthPage from './Components/AuthPage';
import OrderHistoryPage from './Components/OrderHistoryPage';
import { useProductStore } from './Stores/ProductStore';
import Navbar from './Components/Navbar'
import AdminDashboard from './Components/AdminDashboard';
import ProtectedAdminRoute from './privateRoutes/ProtectedAdminRoute';
import ProtectedSellerRoute from './privateRoutes/ProtectedSellerRoute';
import { Routes, Route } from "react-router-dom"
import SellerDashboard from './Components/SellerDashboard';
import CheckoutPage from './Components/CheckoutPage';
import ProtectedCustomerRoute from './privateRoutes/ProtectedCustomerRoute';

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
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <Navbar />
      <div className="mt-16 px-4">
        <Routes>
          <Route path="/" element={
            <div>
              <h1 className="text-2xl font-bold mb-4">Welcome</h1>
              <ProductPage />
            </div>
          } />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/AdminDashboard" element={<AdminDashboard />} />
          </Route>
          <Route element={<ProtectedSellerRoute />}>
            <Route path="/SellerDashboard" element={<SellerDashboard />} />
          </Route>
          <Route element={<ProtectedCustomerRoute />}>
            <Route path="/CheckoutPage" element={<CheckoutPage />} />
          </Route>
        </Routes>
      </div>
    </>

  );
}

export default App;
