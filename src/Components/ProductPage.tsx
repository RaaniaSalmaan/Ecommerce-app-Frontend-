import { useCartStore } from '../Stores/CartStore';
import { useProductStore } from '../Stores/ProductStore';
import { Button } from "@/components/ui/button"
import ProductItem from './ProductItems';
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


export default ProductPage;

