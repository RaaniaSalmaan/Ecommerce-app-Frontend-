
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/Stores/AuthStore";
import { toast } from "sonner"

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const fetchUser = useAuthStore((state) => state.fetchUser);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!res.ok) {
        toast("Invalid username or password");
        return;
      }

      const data = await res.json();

      localStorage.setItem("token", data.token);
      await fetchUser();
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      toast("Server error while logging in");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded bg-gray border-2">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          className="w-full border p-2 mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="w-full border p-2 mb-4"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
