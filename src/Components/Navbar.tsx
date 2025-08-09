import { Link } from "react-router-dom"
import CartPopover from "./popovers/CartPopover";
import ProfilePopover from "./popovers/ProfilePopover";
function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 shadow-xl bg-pink-100 px-4 py-2 flex justify-between items-center">

            <Link to="/" className="text-pink-950 font-semibold text-2xl italic">Grabzo </Link>
            <div>
                <CartPopover />
                <ProfilePopover />
            </div>
        </nav>
    )
};
export default Navbar;