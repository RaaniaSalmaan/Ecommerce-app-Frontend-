import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner"

function ProtectedSellerRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    toast("Only seller can access this page");
    return <Navigate to="/login" />;
  }

  try {
    const decoded: any = jwtDecode(token);
    if (decoded.role !== "ROLE_SELLER") {
      toast("Only seller can access this page");
      return <Navigate to="/login" />;
    }

    return <Outlet />;
  } catch (err) {
    console.error("Token decoding error", err);
    toast("Invalid token");
    return <Navigate to="/login" />;
  }
}

export default ProtectedSellerRoute;
