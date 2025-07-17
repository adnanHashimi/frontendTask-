import axios from "axios";

const API_URL = "http://localhost:5050/api/auth";

const api = axios.create({
  withCredentials: true,
});

export const register = async (userData) => {
  const response = await api.post(`${API_URL}/register`, userData);
  return response.data;
};

export const login = async (credentials) => {
  const response = await api.post(`${API_URL}/login`, credentials);
  return response.data;
};

export const logout = async () => {
  const response = await api.post(`${API_URL}/logout`);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get(`${API_URL}/me`);
  return response.data;
};
