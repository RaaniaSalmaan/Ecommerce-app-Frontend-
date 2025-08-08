import { useCartStore } from '@/Stores/CartStore';
import { Button } from "@/Components/ui/button";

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

const productImagesMap: Record<number, string> = {
  1: "https://cdn.mos.cms.futurecdn.net/7Dy2kCDVQvA5P68vkQQVNi.jpg",
  2: "https://interwood.pk/cdn/shop/files/Deco_6_Person_Dining_Table_1_c35dc43d-5a30-4b98-b2d9-2510e7339c4c_1160x_crop_center.jpg?v=1754488991",
  3: "https://litb-cgis.rightinthebox.com/images/640x640/202210/bps/product/inc/qegxxy1665745094944.jpg?fmt=webp&v=1",
  4: "https://profine.pk/wp-content/uploads/2024/12/WhatsApp-Image-2025-03-06-at-2.06.38-PM-1.webp",
  5: "https://cobbitaly.com/cdn/shop/files/NDVG1617KHAKI_2_deab1746-47dc-45a8-b893-0773fbebd451.jpg?v=1753523141&width=1800",
  6: "https://www.gcentre.lk/wp-content/uploads/2024/07/Canon-EOS-90D-DSLR-Camera-with-18-135mm-IS-USM-Lens-2.jpg.webp",
  52: "https://img.drz.lazcdn.com/static/pk/p/133d2b5fd7a5aec007506e07d7f76fbd.jpg_720x720q80.jpg",
  202: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNAhh22JWk3rzPXBHXS102VLKJ_uU9vdarPN0MFhVMkv2R_wEm_GkfKFbH-6Z2YmcY5vo&usqp=CAU",
  302: "https://m.media-amazon.com/images/I/61RsdSShPUL.jpg",
  352: "https://shop.mango.com/assets/rcs/pics/static/T8/fotos/S/87050655_78_D1.jpg?imwidth=2048&imdensity=1&ts=1732806266775",
  602: "https://www.redragon.com.pk/cdn/shop/files/61tMN7noMoL._AC_SL1500_2048x2048_307b40cb-ee66-421b-b3b1-aa5cc0a33776.webp?v=1691081412",
  603: "https://powerhouseexpress.com.pk/cdn/shop/files/1hora-gar162b-20w-charger-dual-u-c-type-c-to-type-c-cable_9bbbe946-eedf-4a38-8734-3662dd298950.webp?v=1746242032&width=1100"
};

function ProductItem({ product }: { product: Product }) {
  const addToCart = useCartStore(state => state.addToCart);

  return (
    <div className="border p-4 flex flex-col justify-between">
      <img
        src={productImagesMap[product.id] || "/placeholder.png"}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-2"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-500">Rs. {product.price}</p>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </div>
  );
}

export default ProductItem;
