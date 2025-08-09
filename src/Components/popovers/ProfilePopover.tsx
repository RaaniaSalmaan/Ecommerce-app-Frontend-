import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { User } from 'lucide-react';
import { useAuthStore } from "@/Stores/AuthStore";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/Components/ui/popover";
import { toast } from "sonner"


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
        toast("User logged out");
        navigate("/");
      } else {
        toast("Logout failed.");
      }
    } catch (err) {
      console.error("Logout error:", err);
      toast("Something went wrong.");
    }
  };

  return (
    <Popover>
      <PopoverTrigger >
        <User />
      </PopoverTrigger>
      <PopoverContent className=" bg-fuchsia-50 space-y-2">
        <Button onClick={() => navigate("/login")}>Login</Button>
        <br />
        <Button onClick={() => navigate("/orders")}>My Orders</Button>
        <br />
        <Button onClick={() => navigate("/AdminDashboard")}> Admin Dashboard</Button>
        <br />
        <Button onClick={() => navigate("/SellerDashboard")}> Seller Dashboard</Button>
        <br />
        <Button onClick={handleLogout}>Logout</Button>

      </PopoverContent>
    </Popover>
  );
}

export default ProfilePopover;
