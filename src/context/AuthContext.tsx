"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// This is a Mock Auth Context designed to perfectly simulate Firebase Auth.
// To switch to real Firebase later, you just swap out the `login` function to call `signInWithEmailAndPassword`
// and listen to `onAuthStateChanged`.

interface User {
  email: string;
  role: "admin";
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mock session on load
    const storedSession = localStorage.getItem("rmm_mock_session");
    if (storedSession) {
      setUser({ email: storedSession, role: "admin" });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Hardcoded mock admin
    if (email === "admin@realmadridmumbai.com" && pass === "HalaMadrid14") {
      setUser({ email, role: "admin" });
      localStorage.setItem("rmm_mock_session", email);
      setLoading(false);
    } else {
      setLoading(false);
      throw new Error("Invalid credentials. Access denied.");
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("rmm_mock_session");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
