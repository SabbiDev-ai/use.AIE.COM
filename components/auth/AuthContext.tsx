"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type AuthRole = "user" | "host";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: AuthRole;
  verified: boolean;
};

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
};

type AuthContextValue = AuthState & {
  login: (email: string, password: string, remember?: boolean, role?: AuthRole) => Promise<void>;
  register: (name: string, email: string, password: string, remember?: boolean) => Promise<void>;
  logout: () => void;
  sendPasswordReset: (email: string) => Promise<void>;
  resetPassword: (token: string, password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "aipai_auth_session";

const fakeUsers: AuthUser[] = [
  { id: "host-1", name: "Taylor Host", email: "host@example.com", role: "host", verified: true },
  { id: "user-1", name: "Avery Shopper", email: "user@example.com", role: "user", verified: true },
];

const getCookieSession = (): AuthUser | null => {
  if (typeof document === "undefined") return null;
  const cookie = document.cookie.split("; ").find((item) => item.startsWith(`${STORAGE_KEY}=`));
  if (!cookie) return null;
  try {
    return JSON.parse(decodeURIComponent(cookie.split("=")[1]));
  } catch {
    return null;
  }
};

const setSessionCookie = (user: AuthUser | null, remember = false) => {
  if (typeof document === "undefined") return;
  if (user) {
    const payload = encodeURIComponent(JSON.stringify(user));
    const maxAge = remember ? `; max-age=${60 * 60 * 24 * 7}` : "";
    document.cookie = `${STORAGE_KEY}=${payload}; path=/${maxAge}`;
  } else {
    document.cookie = `${STORAGE_KEY}=; path=/; max-age=0`;
  }
};

const getStoredSession = (): AuthUser | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    const sessionRaw = sessionStorage.getItem(STORAGE_KEY);
    if (sessionRaw) return JSON.parse(sessionRaw);
    return getCookieSession();
  } catch {
    return null;
  }
};

const setStoredSession = (user: AuthUser | null, remember = false) => {
  if (typeof window === "undefined") return;
  if (user) {
    const payload = JSON.stringify(user);
    if (remember) {
      localStorage.setItem(STORAGE_KEY, payload);
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, payload);
      localStorage.removeItem(STORAGE_KEY);
    }
    setSessionCookie(user, remember);
  } else {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setSessionCookie(null);
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true, error: null });

  useEffect(() => {
    const stored = getStoredSession() ?? (() => {
      if (typeof window !== "undefined") {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
      }
      return null;
    })();
    setState({ user: stored, loading: false, error: null });
  }, []);

  const login = async (email: string, password: string, remember = false, role: AuthRole = "user") => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    await new Promise((resolve) => setTimeout(resolve, 400));
    const match = fakeUsers.find((user) => user.email === email && user.role === role);
    if (!match) {
      setState({ user: null, loading: false, error: "Invalid credentials or role." });
      throw new Error("Invalid credentials or role.");
    }
    const user = { ...match };
    setStoredSession(user, remember);
    setState({ user, loading: false, error: null });
  };

  const register = async (name: string, email: string, password: string, remember = false) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    await new Promise((resolve) => setTimeout(resolve, 400));
    const user: AuthUser = { id: `user-${Date.now()}`, name, email, role: "user", verified: false };
    fakeUsers.push(user);
    setStoredSession(user, remember);
    setState({ user, loading: false, error: null });
  };

  const logout = () => {
    setStoredSession(null);
    setState({ user: null, loading: false, error: null });
  };

  const sendPasswordReset = async (email: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!fakeUsers.some((user) => user.email === email)) {
      throw new Error("Email not found.");
    }
  };

  const resetPassword = async (token: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!token) {
      throw new Error("Invalid reset token.");
    }
  };

  const value = useMemo(
    () => ({
      ...state,
      login,
      register,
      logout,
      sendPasswordReset,
      resetPassword,
    }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
