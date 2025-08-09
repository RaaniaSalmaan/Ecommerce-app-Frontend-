import { Trash } from 'lucide-react';
import { Button } from "@/Components/ui/button";
import { useCartStore } from '@/Stores/CartStore';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/Stores/AuthStore';
import { toast } from "sonner"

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
};

type CartItemType = Product & { quantity: number };

function CartItem(item: CartItemType) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCartStore();

  return (
    <li className="flex justify-between items-center bg-white shadow-sm p-4 rounded-lg border border-gray-200 mb-3">
      <span className="text-lg font-medium text-gray-800">
        {item.name}{" "}
        <span className="text-gray-500">
          - Rs {item.price} x {item.quantity} = Rs {item.price * item.quantity}
        </span>
      </span>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="w-8 h-8 p-0"
          onClick={() => decreaseQuantity(item.id)}
        >
          -
        </Button>
        <span className="w-6 text-center">{item.quantity}</span>
        <Button
          variant="outline"
          className="w-8 h-8 p-0"
          onClick={() => increaseQuantity(item.id)}
        >
          +
        </Button>
        <Button
          className="w-8 h-8 p-0 bg-red-600"
          onClick={() => removeFromCart(item.id)}
        >
          <Trash size={16} />
        </Button>
      </div>
    </li>
  );
}

function CartPage() {
  const { cartItems, clearCart } = useCartStore();
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);

  const total = cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const handleCheckout = async () => {
    const productIds = cartItems.map((item) => item.id);
    const quantities = cartItems.map((item) => item.quantity);

    try {
      const response = await fetch("http://localhost:8080/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ productIds, quantities }),
      });

      if (response.ok) {
        clearCart();
        navigate("/CheckoutPage");
      } else {
        toast("Failed to place order.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast("Something went wrong.");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-gray-50 rounded-xl shadow-md">
      <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        🛒 Cart
      </h3>

      {cartItems.length > 0 ? (
        <>
          <ul>
            {cartItems.map((item: CartItemType) => (
              <CartItem key={item.id} {...item} />
            ))}
          </ul>

          <h4 className="mt-6 text-xl font-semibold text-gray-900 border-t pt-4">
            Total Price: Rs {total}
          </h4>

          <div className="mt-4">
            <Button
              className="w-full py-2 text-lg"
              onClick={handleCheckout}
            >
              Checkout
            </Button>
          </div>
        </>
      ) : (
        <p className="text-gray-500 text-lg">Your cart is empty</p>
      )}
    </div>
  );
}

export default CartPage;
