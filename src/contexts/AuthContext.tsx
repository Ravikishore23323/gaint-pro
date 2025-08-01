"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // This function runs only on the client
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem("contextual-assistant-user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem("contextual-assistant-user");
      } finally {
        setLoading(false);
      }
    };
    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // This is a dummy login function as per the requirements.
    // In a real app, you would make an API call here.
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (email === "user@example.com" && password === "password") {
          const userData: User = { email };
          localStorage.setItem("contextual-assistant-user", JSON.stringify(userData));
          setUser(userData);
          resolve();
        } else {
          reject(new Error("Invalid email or password. Use 'user@example.com' and 'password'."));
        }
      }, 500);
    });
  };

  const logout = () => {
    localStorage.removeItem("contextual-assistant-user");
    setUser(null);
    router.push("/login");
  };

  const value = { user, loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
