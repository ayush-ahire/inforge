"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface AuthUser {
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoggedIn: boolean;
  hydrated: boolean;
  setHydrated: (hydrated: boolean) => void;
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
  logout: () => void;
  syncCookie: () => void;
}

const COOKIE_NAME = "inkforge_token";
const COOKIE_AGE = 60 * 60 * 24 * 7;

function writeAuthCookie(token: string | null) {
  if (typeof document === "undefined") return;

  if (!token) {
    document.cookie = `${COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
    return;
  }

  document.cookie = `${COOKIE_NAME}=${token}; path=/; max-age=${COOKIE_AGE}; SameSite=Lax`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      hydrated: false,
      setHydrated: (hydrated) => set({ hydrated }),
      setAuth: (user, token) => {
        writeAuthCookie(token);
        set({ user, token, isLoggedIn: true });
      },
      clearAuth: () => {
        writeAuthCookie(null);
        set({ user: null, token: null, isLoggedIn: false });
      },
      logout: () => {
        writeAuthCookie(null);
        set({ user: null, token: null, isLoggedIn: false });
      },
      syncCookie: () => {
        writeAuthCookie(get().token);
      },
    }),
    {
      name: "inkforge-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isLoggedIn: state.isLoggedIn,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        state.setHydrated(true);
        state.syncCookie();
      },
    }
  )
);
