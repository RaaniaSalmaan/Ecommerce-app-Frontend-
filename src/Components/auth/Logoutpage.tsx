import { useAuthStore } from "@/Stores/AuthStore";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner"

export default function LogoutButton() {
  const clearUser = useAuthStore((state) => state.clearUser);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/logout", {
        method: "POST",
        credentials: "include",
      });

      if (res.ok) {
        clearUser();
        toast("You have been logged out!");
        navigate("/");
      } else {
        toast("Logout failed.");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast("An error occurred.");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Logout
    </button>
  );
}
