import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { AuthUser } from "../api/auth";

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  setSession: (user: AuthUser) => void;
  logout: () => void;
};

const STORAGE_KEY = "product-catalog-auth";
const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token: user?.accessToken ?? null,
      isAuthenticated: Boolean(user?.accessToken),
      setSession: (nextUser) => {
        writeStorage(STORAGE_KEY, JSON.stringify(nextUser));
        setUser(nextUser);
      },
      logout: () => {
        removeStorage(STORAGE_KEY);
        setUser(null);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}

function readStoredUser(): AuthUser | null {
  const storedValue = readStorage(STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  try {
    return JSON.parse(storedValue) as AuthUser;
  } catch {
    removeStorage(STORAGE_KEY);
    return null;
  }
}

function readStorage(key: string): string | null {
  return typeof localStorage?.getItem === "function" ? localStorage.getItem(key) : null;
}

function writeStorage(key: string, value: string) {
  if (typeof localStorage?.setItem === "function") {
    localStorage.setItem(key, value);
  }
}

function removeStorage(key: string) {
  if (typeof localStorage?.removeItem === "function") {
    localStorage.removeItem(key);
  }
}
