import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:5050/api/tasks";

const api = axios.create({
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      toast.error("Session expired. Please login again.");
    }
    return Promise.reject(error);
  }
);

export const fetchTasks = async () => {
  try {
    const response = await api.get(`${API_URL}/getAllTasks`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch tasks");
  }
};

export const fetchTask = async (id) => {
  try {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch task");
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await api.post(`${API_URL}/PostTask`, taskData);
    toast.success("Task created successfully");
    return response.data;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to create task");
    throw error;
  }
};

export const updateTask = async (id, taskData) => {
  try {
    const response = await api.put(`${API_URL}/${id}`, taskData);
    toast.success("Task updated successfully");
    return response.data;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to update task");
    throw error;
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`${API_URL}/${id}`);
    toast.success("Task deleted successfully");
    return response.data;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to delete task");
    throw error;
  }
};
