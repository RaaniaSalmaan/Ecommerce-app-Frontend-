import { Link } from "react-router-dom"
import CartPopover from "./CartPopover";
import ProfilePopover from "./ProfilePopover";
function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 shadow-md bg-gray-400 px-4 py-2 flex justify-between items-center">

            <Link to="/"> Shopping </Link>
            <div>
                <CartPopover />
                <ProfilePopover />
            </div>
        </nav>
    )
};
export default Navbar;