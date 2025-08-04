import { Trash } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useCartStore } from '../Stores/CartStore';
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


function CartItem(item: CartItem) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCartStore();

  return (
    <li>
      <span>{item.name} - Rs {item.price} x {item.quantity} = Rs {item.price * item.quantity}</span>
      <Button onClick={() => decreaseQuantity(item.id)}>-</Button>
      <span> {item.quantity} </span>
      <Button onClick={() => increaseQuantity(item.id)}>+</Button>
      <Button onClick={() => removeFromCart(item.id)}>
        <Trash />
      </Button>
    </li>
  );
}

// CartPage component
function CartPage() {
  const { cartItems } = useCartStore();
  let total = cartItems.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0)
  return (
    <div>
      <h3>Cart:</h3>
      <ul>
        {
          cartItems.map((item: CartItem) => (
            <CartItem key={item.id} {...item} />
          ))
        }
      </ul>
      <h4><strong>Total Price: Rs {total} </strong></h4>
      <div>
        <Button> Checkout </Button>
      </div>
    </div>
  );
}

export default CartPage;
