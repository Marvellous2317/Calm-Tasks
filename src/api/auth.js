import axiosInstance from "./axios";

export const login = async (payload) => {
  const response = await axiosInstance.post("/auth/login", payload);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data;
};

export const refreshToken = async (refreshToken) => {
  const response = await axiosInstance.post("/auth/refresh", {
    refreshToken,
    expireInMins: 30,
  });
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};