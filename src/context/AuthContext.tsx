import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem("user");
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasSession = localStorage.getItem("hasSession");
    if (!hasSession) {
      setLoading(false);
      return; // skip the call entirely for guests
    }
    // on every app load, check if cookie is still valid
    api
      .get("/users/me")
      .then((res) => {
        setUser(res.data.data.user);
        localStorage.setItem("user", JSON.stringify(res.data.data.user));
      })
      .catch(() => {
        setUser(null);
        localStorage.removeItem("user");
      })
      .finally(() => setLoading(false));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = async () => {
    await api.get("/users/logout");
    setUser(null);
    localStorage.removeItem("hasSession");
    localStorage.removeItem("user");
    localStorage.removeItem("user");
  };

  if (loading) return <div>Loading....</div>;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
