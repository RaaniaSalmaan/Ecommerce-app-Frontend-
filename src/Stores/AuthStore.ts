import { create } from "zustand";

type User = {
  id: number;
  username: string;
  role: string;
  loginTime: string;
  expirationTime: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  setUser: (user: User) => void;
  setToken: (token: string | null) => void;
  clearUser: () => void;
  fetchUser: () => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  setUser: (user) => set({ user }),

  setToken: (token) => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
    set({ token });
  },

  clearUser: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
  },

  fetchUser: async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      set({ user: null, token: null });
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/users/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        set({ user: data, token });
      } else {
        set({ user: null, token: null });
      }
    } catch (err) {
      console.error("Error fetching user:", err);
      set({ user: null, token: null });
    }
  },
}));
