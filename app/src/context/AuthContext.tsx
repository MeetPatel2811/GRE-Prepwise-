import React, { createContext, useContext, useMemo, useState } from "react";
import { signIn, signOut, signUp } from "../auth/cognito"; // <-- named imports

type AuthContextType = {
  userEmail: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    await signIn(email, password);
    setUserEmail(email);
  };

  const register = async (email: string, password: string) => {
    await signUp(email, password);
  };

  const logout = () => {
    if (userEmail) signOut(userEmail);
    setUserEmail(null);
  };

  const val = useMemo<AuthContextType>(
    () => ({ userEmail, login, register, logout }),
    [userEmail]
  );

  return <AuthContext.Provider value={val}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
