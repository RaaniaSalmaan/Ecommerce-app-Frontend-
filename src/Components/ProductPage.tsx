import { useCartStore } from '../Stores/CartStore';
import { useProductStore } from '../Stores/ProductStore';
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
  shop: {
    name: string;
    shopid: number;
  };
};
type CartItem = Product & { quantity: number };

function ProductPage() {
  const products = useProductStore((state) => state.products);
  
  return (
    <div className="p-4">
      <h2>Products</h2>
      <div className="grid gap-4
        sm:grid-cols-1
        md:grid-cols-3
        lg:grid-cols-5">
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function ProductItem({ product }: { product: Product }) {
  const addToCart = useCartStore(state => state.addToCart);

  return (
    <div className="border p-4 flex flex-col justify-between ">

      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-lightgray">Rs. {product.price}</p>
      <Button onClick={() => addToCart(product)}>
        Add to Cart
      </Button>
    </div>
  );
}
export default ProductPage;

