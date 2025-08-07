import { Navigate, Outlet } from "react-router-dom";
import {jwtDecode} from "jwt-decode";


function ProtectedAdminRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Only admin can access this page");
    return <Navigate to="/login" />;
  }

  try {
    const decoded: any = jwtDecode(token);
    if (decoded.role !== "ROLE_ADMIN") {
      alert("Only admin can access this page");
      return <Navigate to="/login" />;
    }

    return <Outlet />;
  } catch (err) {
    console.error("Token decoding error", err);
    alert("Invalid token");
    return <Navigate to="/login" />;
  }
}

export default ProtectedAdminRoute;
