import { useCartStore } from '../Stores/CartStore';
import { Button } from "@/components/ui/button"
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
function ProductItem({ product }: { product: Product }) {
  const addToCart = useCartStore(state => state.addToCart);

  return (
    <div className="border p-4 flex flex-col justify-between ">
      <img src = " https://i.pinimg.com/1200x/7f/24/92/7f249252404646c08d90976505cb6937.jpg" />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-lightgray">Rs. {product.price}</p>
      <Button onClick={() => addToCart(product)}>
        Add to Cart
      </Button>
    </div>
  );
}
export default ProductItem;