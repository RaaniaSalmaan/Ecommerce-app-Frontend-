import { useEffect, useState } from "react";
import { useAuthStore } from "../Stores/AuthStore";
import ProductItem from "./ProductItems";
// Role type
export type Role = {
  id: number;
  roleName: string; // e.g., "ROLE_SELLER"
};

// Seller type
export type Seller = {
  id: number;
  name: string;
  roles: Role;
};

// Product type
export type Product = {
  id: number;
  name: string;
  price: number;
  category: Category;
  quantity: number;
  totalPrice: number;

};
type Category = {
  name: string;
};
// Shop type
export type Shop = {
  seller: Seller;
  name: string;
  shopid: number;
  productList: Product[];
};

// If you're getting an array of shops, you can define:
export type ShopList = Shop[];

const SellerDashboard = () => {
  const [shops, setShops] = useState<Shop[]>([]);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchShops = async () => {
      if (!user || !token) return;

      try {
        const res = await fetch("http://localhost:8080/shops/my", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setShops(data);
      } catch (error) {
        console.error("Error fetching Shops:", error);
      }
    };

    fetchShops();
  }, [user, token]);

  return (
    <div>
      <h1>Your Shops</h1>
      {shops.length === 0 ? (
        <p>No shops found.</p>
      ) : (
        shops.map((shop) => (
          <div key={shop.shopid} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
            <h2><strong>{shop.name}</strong></h2>
            <p>Seller: {shop.seller.name}</p>

            <h3>Products:</h3>
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-5">
              {shop.productList.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SellerDashboard;
