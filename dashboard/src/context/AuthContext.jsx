import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

const AuthContext = createContext(null);

function extractInitialToken() {
  const params = new URLSearchParams(window.location.search);
  const urlToken = params.get("token");
  if (urlToken) {
    localStorage.setItem("kite_token", urlToken);
    params.delete("token");
    const cleanSearch = params.toString();
    const nextUrl =
      window.location.pathname +
      (cleanSearch ? `?${cleanSearch}` : "") +
      window.location.hash;
    window.history.replaceState({}, "", nextUrl);
    return urlToken;
  }
  return localStorage.getItem("kite_token");
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(extractInitialToken);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));
  const [portfolioRefreshKey, setPortfolioRefreshKey] = useState(0);

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: API_BASE_URL,
      withCredentials: true,
    });
    instance.interceptors.request.use((config) => {
      const activeToken = localStorage.getItem("kite_token");
      if (activeToken) {
        config.headers.Authorization = `Bearer ${activeToken}`;
      }
      return config;
    });
    return instance;
  }, []);

  const refreshUser = async () => {
    const activeToken = localStorage.getItem("kite_token");
    if (!activeToken) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const res = await api.get("/api/auth/me");
      setUser(res.data.user);
      return res.data.user;
    } catch {
      localStorage.removeItem("kite_token");
      setToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const saveSession = (nextToken, nextUser) => {
    localStorage.setItem("kite_token", nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async ({ identifier, password }) => {
    const res = await api.post("/api/auth/login", { identifier, password });
    saveSession(res.data.token, res.data.user);
    return res.data;
  };

  const signup = async ({ name, email, phone, password }) => {
    const res = await api.post("/api/auth/signup", {
      name,
      email,
      phone,
      password,
    });
    saveSession(res.data.token, res.data.user);
    return res.data;
  };

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // Ignore logout network issues
    }
    localStorage.removeItem("kite_token");
    setToken(null);
    setUser(null);
  };

  const triggerPortfolioRefresh = () => {
    setPortfolioRefreshKey((k) => k + 1);
  };

  return (
    <AuthContext.Provider
      value={{
        api,
        user,
        setUser,
        token,
        loading,
        login,
        signup,
        logout,
        refreshUser,
        portfolioRefreshKey,
        triggerPortfolioRefresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
