"use client";
import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import { apiClient } from "@/lib/api";

type User = { email: string; firstName: string; lastName: string };

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setTokens: (access: string, refresh: string) => void;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const decodeEmail = (access: string): string => {
    try {
      return JSON.parse(atob(access.split(".")[1])).email ?? "";
    } catch {
      return "";
    }
  };

  const refreshUser = useCallback(async () => {
    try {
      const res = await apiClient.get<{ email: string; first_name: string; last_name: string }>("/api/profile/");
      setUser({ email: res.data.email, firstName: res.data.first_name, lastName: res.data.last_name });
    } catch {}
  }, []);

  const setTokens = useCallback((access: string, refresh: string) => {
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    setToken(access);
    const email = decodeEmail(access);
    setUser({ email, firstName: "", lastName: "" });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setToken(null);
    setUser(null);
    window.location.href = "/";
  }, []);

  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) {
      setToken(access);
      const email = decodeEmail(access);
      setUser({ email, firstName: "", lastName: "" });
      // Fetch real name from profile in background
      apiClient.get<{ email: string; first_name: string; last_name: string }>("/api/profile/")
        .then(res => setUser({ email: res.data.email, firstName: res.data.first_name, lastName: res.data.last_name }))
        .catch(() => {});
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await apiClient.post<{ access: string; refresh: string }>(
      "/api/auth/token/",
      { email, password }
    );
    setTokens(res.data.access, res.data.refresh);
  }, [setTokens]);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, setTokens, refreshUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
