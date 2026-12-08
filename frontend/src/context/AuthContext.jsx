import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = checking

  const clearTokens = () => {
    localStorage.removeItem("as_access");
    localStorage.removeItem("as_refresh");
  };

  const check = useCallback(async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
      return;
    } catch {}
    const refreshToken = localStorage.getItem("as_refresh");
    if (!refreshToken) {
      try {
        await api.post("/auth/refresh");
        const { data } = await api.get("/auth/me");
        setUser(data);
        return;
      } catch {
        setUser(null);
        return;
      }
    }
    try {
      const { data: r } = await api.post("/auth/refresh", { refresh_token: refreshToken });
      if (r.access_token) localStorage.setItem("as_access", r.access_token);
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch {
      clearTokens();
      setUser(null);
    }
  }, []);

  useEffect(() => { check(); }, [check]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    if (data.access_token) localStorage.setItem("as_access", data.access_token);
    if (data.refresh_token) localStorage.setItem("as_refresh", data.refresh_token);
    const userData = { id: data.id, email: data.email, name: data.name, role: data.role };
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    clearTokens();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, checking: user === undefined }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
