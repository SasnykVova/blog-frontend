import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IUser {
  _id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
}

interface IAuthStore {
  user: IUser | null;
  token: string;
  isHydrated: boolean;

  setUser: (userData: IUser) => void;
  setToken: (token: string) => void;
  setHydrated: () => void;

  logout: () => void;
}

export const useAuthStore = create<IAuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: "",
      isHydrated: false,

      setUser: (userData) => set(() => ({ user: userData })),
      setToken: (token) => set(() => ({ token: token })),
      logout: () => set(() => ({ user: null, token: "" })),
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
