import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner"

function ProtectedCustomerRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    toast("Only customer can place order");
    return <Navigate to="/login" />;
  }

  try {
    const decoded: any = jwtDecode(token);
    if (decoded.role !== "ROLE_CUSTOMER") {
      toast("Only customer can place order");
      return <Navigate to="/login" />;
    }

    return <Outlet />;
  } catch (err) {
    console.error("Token decoding error", err);
    toast("Invalid token");
    return <Navigate to="/login" />;
  }
}

export default ProtectedCustomerRoute;
