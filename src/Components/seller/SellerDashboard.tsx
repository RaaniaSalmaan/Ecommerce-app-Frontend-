import { useEffect, useState } from "react";
import { useAuthStore } from "../../Stores/AuthStore";
import ProductItem from "../products/ProductItems";
import { Button } from "@/Components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/Components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const shopSchema = z.object({
  name: z.string().min(5, "Shop name must be at least 5 characters"),
});

type ShopFormValues = z.infer<typeof shopSchema>;

type Role = {
  id: number;
  roleName: string;
};

type Seller = {
  id: number;
  name: string;
  roles: Role;
};

type Product = {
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

type Shop = {
  seller: Seller;
  name: string;
  shopid: number;
  productList: Product[];
};

const SellerDashboard = () => {
  const [shops, setShops] = useState<Shop[]>([]);
  const [editShopId, setEditShopId] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ShopFormValues>({
    resolver: zodResolver(shopSchema),
  });

  useEffect(() => {
    fetchShops();
  }, [user, token]);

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

  const deleteShop = async (shopId: number) => {
    try {
      const res = await fetch(`http://localhost:8080/shop/${shopId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        fetchShops();
      }
    } catch (error) {
      console.error("Error deleting shop:", error);
    }
  };

  const onSubmit = async (data: ShopFormValues) => {
    if (!editShopId || !user) return;

    try {
      const res = await fetch(`http://localhost:8080/shops/${editShopId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          shopid: editShopId,
          seller: user,
        }),
      });

      if (res.ok) {
        fetchShops();
        setEditShopId(null);
        reset();
        setIsDialogOpen(false);
      }
    } catch (error) {
      console.error("Error updating shop:", error);
    }
  };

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

            <div className="flex gap-2 my-2">
              <Button onClick={() => deleteShop(shop.shopid)}>Delete</Button>

              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger className="bg-black text-white rounded-md px-4" onClick={() => {
                  setEditShopId(shop.shopid);
                  setValue("name", shop.name);
                  setIsDialogOpen(true);
                }}>
                  Update
                </DialogTrigger>

                <DialogContent>
                  <h3 className="text-lg font-bold mb-2">Update Shop</h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                    <input
                      {...register("name")}
                      placeholder="New Shop Name"
                      className="border border-gray-400 p-2 w-full"
                    />
                    {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
                    <Button type="submit">Save</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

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
