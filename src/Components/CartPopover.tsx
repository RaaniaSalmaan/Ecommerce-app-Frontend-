import { useNavigate } from "react-router-dom"
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../Stores/CartStore';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

function CartPopover() {
    const cartItems = useCartStore(state => state.cartItems);
    const navigate = useNavigate();
    const visibleItems = cartItems.slice(0, 4);
    const extraCount = cartItems.length - 4;
    return (
        <Popover>
            <PopoverTrigger className='pop'> <ShoppingCart /></PopoverTrigger>
            <PopoverContent className='popover-content'>
                {visibleItems.map((item, index) => {
                    return (
                        <div key={index} className="cart-item">
                            <span> {item.name} </span>
                            <span> x  {item.quantity}</span>
                        </div>
                    );
                })}

                {extraCount > 0 && (
                    <p className="more-items"> + {extraCount} more...</p>
                )}

                <button onClick={() => navigate("/cart")} className="go-to-cart">
                    Go to Cart
                </button>
            </PopoverContent>
        </Popover>
    )
}
export default CartPopover;