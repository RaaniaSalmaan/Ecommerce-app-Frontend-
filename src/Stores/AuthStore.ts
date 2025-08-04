import { create } from "zustand";

interface User {
  id: number;
  username: string;
  role: string;
  loginTime: string;
  expirationTime: string;
}

interface AuthState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  setUser: (user) => set({ user }),

  clearUser: () => set({ user: null }),

  fetchUser: async () => {
    try {
      const res = await fetch("http://localhost:8080/users/me", {
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();
        set({ user: data }); // set full user object
      } else {
        set({ user: null });
      }
    } catch (err) {
      set({ user: null });
    }
  },
}));
