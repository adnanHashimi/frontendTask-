import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import * as authApi from "../api/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const [user, setUser] = useState(() => {
    return cookies.user || null;
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const verifiedUser = await authApi.getCurrentUser();
        setUser(verifiedUser);
        setCookie("user", JSON.stringify(verifiedUser), { path: "/" });
      } catch (err) {
        console.error(
          "Token verification failed",
          err.response?.data || err.message
        );
        removeCookie("user", { path: "/" });
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (cookies.user) {
      verifyToken();
    } else {
      setLoading(false);
    }
  }, []);

  const register = async (userData) => {
    try {
      setLoading(true);
      const registeredUser = await authApi.register(userData);
      setUser(registeredUser);
      setCookie("user", JSON.stringify(registeredUser), { path: "/" });
      navigate("/");
      return true;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      const loggedInUser = await authApi.login(credentials);
      setUser(loggedInUser);
      setCookie("user", JSON.stringify(loggedInUser), { path: "/" });
      navigate("/");
      return true;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
      setUser(null);
      removeCookie("user", { path: "/" });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
