import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from "react-router-dom"
import { ShoppingCart } from 'lucide-react';
import CartPage from '../Components/CartPage';
import { useCartStore } from '../Stores/CartStore';
import '../styles/navbar.css';
import { User } from 'lucide-react';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

function Navbar() {
    const cartItems = useCartStore(state => state.cartItems);
    const navigate = useNavigate();
    const visibleItems = cartItems.slice(0, 4);
    const extraCount = cartItems.length - 4;
    return (
        <nav className='fixed bg-background flex justify-between'>
            <Link to="/"> Shopping </Link>
            <div >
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
                            <p className="more-items">+{extraCount} more...</p>
                        )}

                        <button onClick={() => navigate("/cart")} className="go-to-cart">
                            Go to Cart
                        </button>
                    </PopoverContent>
                </Popover>
                <Popover>
                    <PopoverTrigger className='pop'> <User /></PopoverTrigger>
                    <PopoverContent className='popover-content'> <button onClick={() => navigate("/orders")} > orders</button> </PopoverContent>

                </Popover>
            </div>
        </nav>
    )
};
export default Navbar;