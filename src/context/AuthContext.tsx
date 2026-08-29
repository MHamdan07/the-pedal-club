"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: string;
  role?: "PLAYER" | "ADMIN" | "STAFF";
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { displayName: string; email: string; password?: string; avatarUrl?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateAccount: (data: { displayName: string; email: string; password?: string; avatarUrl?: string }) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = "tpr_player_session_v1";
const USERS_STORAGE_KEY = "tpr_registered_users_v1";

// Seed default demo players so existing test flows work seamlessly
const SEED_USERS: AuthUser[] = [
  {
    id: "usr_burak",
    email: "burak@thepadelrange.com",
    displayName: "Burak",
    avatarUrl: "BK",
    createdAt: "2026-01-15T00:00:00Z",
    role: "PLAYER",
  },
  {
    id: "usr_feyza",
    email: "feyza@thepadelrange.com",
    displayName: "Feyza",
    avatarUrl: "FH",
    createdAt: "2026-02-10T00:00:00Z",
    role: "PLAYER",
  },
  {
    id: "usr_ahmed",
    email: "ahmed@thepadelrange.com",
    displayName: "Ahmed",
    avatarUrl: "AK",
    createdAt: "2026-03-01T00:00:00Z",
    role: "PLAYER",
  },
  {
    id: "usr_mayn",
    email: "mayn@thepadelrange.com",
    displayName: "Mayn",
    avatarUrl: "MN",
    createdAt: "2026-04-05T00:00:00Z",
    role: "PLAYER",
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Load session & seed users on mount
  useEffect(() => {
    try {
      // Ensure seed users are saved
      const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      if (!savedUsers) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(SEED_USERS));
      }

      // Check current session
      const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        setUser(parsed);
      } else {
        // Default demo logged-in user for first-time convenience
        const defaultUser = SEED_USERS[0];
        setUser(defaultUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(defaultUser));
      }
    } catch {
      setUser(SEED_USERS[0]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, _password?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
      const users: AuthUser[] = usersJson ? JSON.parse(usersJson) : SEED_USERS;

      const normalizedEmail = email.trim().toLowerCase();
      let matchedUser = users.find((u) => u.email.toLowerCase() === normalizedEmail);

      // If user is not found, automatically create/log in with fallback display name
      if (!matchedUser) {
        const derivedName = email.split("@")[0] || "Player";
        matchedUser = {
          id: `usr_${Date.now()}`,
          email: normalizedEmail,
          displayName: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
          avatarUrl: derivedName.slice(0, 2).toUpperCase(),
          createdAt: new Date().toISOString(),
          role: "PLAYER",
        };
        users.push(matchedUser);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      }

      setUser(matchedUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(matchedUser));
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || "Failed to log in" };
    }
  };

  const register = async ({
    displayName,
    email,
    password: _password,
    avatarUrl,
  }: {
    displayName: string;
    email: string;
    password?: string;
    avatarUrl?: string;
  }): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const cleanName = displayName.trim();
      const cleanEmail = email.trim().toLowerCase();

      if (!cleanName) {
        setIsLoading(false);
        return { success: false, error: "Display Name is required." };
      }
      if (!cleanEmail) {
        setIsLoading(false);
        return { success: false, error: "Email address is required." };
      }

      const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
      const users: AuthUser[] = usersJson ? JSON.parse(usersJson) : [...SEED_USERS];

      // Check if email already registered
      const existing = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (existing) {
        // Update display name and login
        existing.displayName = cleanName;
        if (avatarUrl) existing.avatarUrl = avatarUrl;
        setUser(existing);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(existing));
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
        setIsLoading(false);
        return { success: true };
      }

      const initials = cleanName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "P";

      const newUser: AuthUser = {
        id: `usr_${Date.now()}`,
        email: cleanEmail,
        displayName: cleanName,
        avatarUrl: avatarUrl || initials,
        createdAt: new Date().toISOString(),
        role: "PLAYER",
      };

      users.push(newUser);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      setUser(newUser);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || "Registration failed" };
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
    router.push("/");
  };

  const updateAccount = async ({
    displayName,
    email,
    password: _password,
    avatarUrl,
  }: {
    displayName: string;
    email: string;
    password?: string;
    avatarUrl?: string;
  }): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "Not logged in" };

    try {
      const cleanName = displayName.trim();
      const cleanEmail = email.trim().toLowerCase();

      const updatedUser: AuthUser = {
        ...user,
        displayName: cleanName || user.displayName,
        email: cleanEmail || user.email,
        avatarUrl: avatarUrl || user.avatarUrl,
      };

      setUser(updatedUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));

      // Update in registry
      const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
      if (usersJson) {
        const users: AuthUser[] = JSON.parse(usersJson);
        const idx = users.findIndex((u) => u.id === user.id);
        if (idx > -1) {
          users[idx] = updatedUser;
          localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
        }
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || "Failed to update account" };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
