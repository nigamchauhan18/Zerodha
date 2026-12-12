import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
const DASHBOARD_URL =
  import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() =>
    localStorage.getItem("zerodha_token")
  );
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("zerodha_token")));

  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch {
        localStorage.removeItem("zerodha_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, [token]);

  const saveSession = (nextToken, nextUser) => {
    localStorage.setItem("zerodha_token", nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const signup = async ({ name, email, phone, password }) => {
    const res = await axios.post(
      `${API_BASE_URL}/api/auth/signup`,
      { name, email, phone, password },
      { withCredentials: true }
    );
    saveSession(res.data.token, res.data.user);
    return res.data;
  };

  const login = async ({ identifier, password }) => {
    const res = await axios.post(
      `${API_BASE_URL}/api/auth/login`,
      { identifier, password },
      { withCredentials: true }
    );
    saveSession(res.data.token, res.data.user);
    return res.data;
  };

  const logout = async () => {
    try {
      await axios.post(
        `${API_BASE_URL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem("zerodha_token");
    setToken(null);
    setUser(null);
  };

  const getDashboardUrl = () => {
    if (!token) return DASHBOARD_URL;
    return `${DASHBOARD_URL}?token=${encodeURIComponent(token)}`;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        signup,
        login,
        logout,
        getDashboardUrl,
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
