import { useState } from "react";
import {
  login as apiLogin,
  logout as apiLogout,
  getCurrentUser as apiGetCurrentUser,
} from "../../api/auth";
import { useAuthStore } from "../../store/useAuthStore";

const useAuth = () => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isFetchingUser, setIsFetchingUser] = useState(false);

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.logout);

  const login = async (credentials) => {
    setIsLoggingIn(true);
    try {
      const data = await apiLogin(credentials);
      const { accessToken, refreshToken, ...userData } = data;

      localStorage.setItem("accessToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      setUser(userData);

      return data;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = async () => {
    setIsLoggingOut(true);
    try {
      await apiLogout();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      clearUser();
      setIsLoggingOut(false);
    }
  };

  const fetchCurrentUser = async () => {
    setIsFetchingUser(true);
    try {
      const data = await apiGetCurrentUser();
      setUser(data);
      return data;
    } finally {
      setIsFetchingUser(false);
    }
  };

  return {
    user,
    login,
    logout,
    fetchCurrentUser,
    isLoggingIn,
    isLoggingOut,
    isFetchingUser,
  };
};

export default useAuth;