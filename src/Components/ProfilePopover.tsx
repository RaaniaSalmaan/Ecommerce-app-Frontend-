import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User } from 'lucide-react';
import { useAuthStore } from "../Stores/AuthStore";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Order = {
  products: string[];
  totalPrice: number;
};
function ProfilePopover() {
  const navigate = useNavigate();
  const clearUser = useAuthStore((state) => state.clearUser);
   const [orders, setOrders] = useState<Order[]>([]);

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/logout", {
        method: "POST",
        credentials: "include",
      });

      if (res.ok) {
        clearUser();
        setOrders([]); 
        alert("User logged out");
        navigate("/");
      } else {
        alert("Logout failed.");
      }
    } catch (err) {
      console.error("Logout error:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <Popover>
      <PopoverTrigger className="pop">
        <User />
      </PopoverTrigger>
      <PopoverContent className="popover-content">
        <Button onClick={() => navigate("/orders")}>My Orders</Button>
        <br />
        <Button onClick={handleLogout}>Logout</Button>
        <br />
        <Button onClick={() => navigate("/login")}>Login</Button>
        <br/>
        <Button onClick={()=>navigate("/AdminDashboard")}> Admin Dashboard</Button>
        <br/>
        <Button onClick={()=>navigate("/SellerDashboard")}> Seller Dashboard</Button>
      </PopoverContent>
    </Popover>
  );
}

export default ProfilePopover;
