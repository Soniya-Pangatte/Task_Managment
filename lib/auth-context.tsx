"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
  isAdmin?: boolean;
}

// Admin credentials
export const ADMIN_EMAIL = "soniyapangatte.falcon@gmail.com";
export const ADMIN_PASSWORD = "Soniya@24";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: { name?: string; email?: string }) => void;
  getAllUsers: () => User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ensure admin account exists and is up to date
    const users = JSON.parse(localStorage.getItem("taskflow_users") || "[]");
    const adminIndex = users.findIndex((u: User) => u.email === ADMIN_EMAIL);
    
    const adminUser = {
      id: adminIndex >= 0 ? users[adminIndex].id : crypto.randomUUID(),
      name: "Admin",
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=Admin`,
      createdAt: adminIndex >= 0 ? users[adminIndex].createdAt : new Date().toISOString(),
      isAdmin: true,
    };
    
    if (adminIndex >= 0) {
      users[adminIndex] = adminUser;
    } else {
      users.push(adminUser);
    }
    localStorage.setItem("taskflow_users", JSON.stringify(users));
    
    // Check for existing session
    const storedUser = localStorage.getItem("taskflow_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const users = JSON.parse(localStorage.getItem("taskflow_users") || "[]");
    const foundUser = users.find((u: User & { password: string }) => 
      u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem("taskflow_user", JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const users = JSON.parse(localStorage.getItem("taskflow_users") || "[]");
    
    if (users.some((u: User) => u.email === email)) {
      return false;
    }
    
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      createdAt: new Date().toISOString(),
      isAdmin: email === ADMIN_EMAIL,
    };
    
    users.push(newUser);
    localStorage.setItem("taskflow_users", JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem("taskflow_user", JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("taskflow_user");
  };

  const updateProfile = (data: { name?: string; email?: string }) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem("taskflow_user", JSON.stringify(updatedUser));
    
    // Also update in users list
    const users = JSON.parse(localStorage.getItem("taskflow_users") || "[]");
    const userIndex = users.findIndex((u: User) => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...data };
      localStorage.setItem("taskflow_users", JSON.stringify(users));
    }
  };

  const getAllUsers = (): User[] => {
    if (!user?.isAdmin) return [];
    const users = JSON.parse(localStorage.getItem("taskflow_users") || "[]");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return users.map(({ password, ...u }: User & { password: string }) => u);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile, getAllUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
