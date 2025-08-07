import { Trash } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useCartStore } from '../Stores/CartStore';
import { useNavigate } from 'react-router-dom';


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
    <li className="flex items-center my-2">
      <span>
        {item.name} - Rs {item.price} x {item.quantity} = Rs {item.price * item.quantity}
      </span>

      <div className="flex items-center gap-2">
        <Button onClick={() => decreaseQuantity(item.id)}>-</Button>
        <span>{item.quantity}</span>
        <Button onClick={() => increaseQuantity(item.id)}>+</Button>
        <Button onClick={() => removeFromCart(item.id)}> <Trash /></Button>
      </div>
    </li>
  );
}

function CartPage() {
  const { cartItems } = useCartStore();
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">🛒 Cart:</h3>
      <ul>
        {cartItems.map((item: CartItemType) => (
          <CartItem key={item.id} {...item} />
        ))}
      </ul>

      <h4 className="mt-4 text-lg font-bold">Total Price: Rs {total}</h4>

      <div className="mt-4">
        <Button onClick={()=>navigate("/CheckoutPage")}>Checkout</Button>
      </div>
    </div>
  );
}

export default CartPage;
