import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      // Demo login - replace with actual API call
      if (email === "admin@psikiater.com" && password === "admin123") {
        const userData = {
          id: 1,
          nama: "Administrator",
          email: email,
          role: "admin",
        };
        const token = "demo-token-" + Date.now();

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return { success: true, user: userData };
      } else {
        return {
          success: false,
          message: "Email atau password salah",
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "Login gagal",
      };
    }
  };

  const register = async (userData) => {
    try {
      // Demo registration - replace with actual API call
      const newUser = {
        id: Date.now(),
        nama: userData.nama,
        email: userData.email,
        role: "user",
      };
      const token = "demo-token-" + Date.now();

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);

      return { success: true, user: newUser };
    } catch (error) {
      return {
        success: false,
        message: "Registrasi gagal",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
