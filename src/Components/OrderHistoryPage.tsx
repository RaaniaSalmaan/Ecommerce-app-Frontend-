import { useEffect, useState } from "react";
import { useAuthStore } from "../Stores/AuthStore";

type Order = {
  products: string[];
  totalPrice: number;
};

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token); // 👈 get token from store

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || !token) return; // 👈 only fetch if token exists

      try {
        const res = await fetch("http://localhost:8080/orders/my", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`, // 👈 add JWT token here
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        console.log("Fetched Orders:", data);

        const filtered = data.filter((order: Order) => order.products.length > 0);
        setOrders(filtered);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, [user, token]); // 👈 include token in dependencies

  return (
    <div>
      <h1>Your Order History</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div>
          {orders.map((order, index) => (
            <div
              key={index}
              style={{
                border: "1px solid black",
                marginBottom: "10px",
                padding: "10px",
              }}
            >
              <h3>Order #{index + 1}</h3>
              <ul>
                {order.products.map((product, i) => (
                  <li key={i}>{product}</li>
                ))}
              </ul>
              <strong>Total Price: {order.totalPrice}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
