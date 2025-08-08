import { useEffect } from 'react'
import './App.css'
import CartPage from '@/Components/customer/CartPage';
import LogoutPage from './Components/auth/Logoutpage';
import ProductPage from './Components/products/ProductPage';
import AuthPage from './Components/auth/AuthPage';
import OrderHistoryPage from './Components/customer/OrderHistoryPage';
import { useProductStore } from './Stores/ProductStore';
import Navbar from './Components/Navbar'
import AdminDashboard from './Components/admin/AdminDashboard';
import ProtectedAdminRoute from './privateRoutes/ProtectedAdminRoute';
import ProtectedSellerRoute from './privateRoutes/ProtectedSellerRoute';
import { Routes, Route } from "react-router-dom"
import SellerDashboard from './Components/seller/SellerDashboard';
import CheckoutPage from './Components/customer/CheckoutPage';
import ProtectedCustomerRoute from './privateRoutes/ProtectedCustomerRoute';

//------------------------------------------------------------------------------------------------------------------------------------------------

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
              <h1 className="text-2xl font-bold mb-4 text-pink-950">Welcome</h1>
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
