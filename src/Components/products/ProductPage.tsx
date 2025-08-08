
import { useProductStore } from "@/Stores/ProductStore";
import ProductItem from "@/Components/products/ProductItems";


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

