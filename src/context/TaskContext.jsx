import {
  createContext,
  useState,
  useEffect,
  useContext,
  useCallback,
} from "react";
import * as taskApi from "../api/tasks";
import { AuthContext } from "./AuthContext";
import { toast } from "react-hot-toast";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  const { isAuthenticated, logout } = useContext(AuthContext);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
      if (err.response?.status === 401) {
        toast.error("Session expired. Logging out.");
        logout();
      } else {
        toast.error("Failed to load tasks.");
      }
    } finally {
      setLoading(false);
    }
  }, [logout]);
  useEffect(() => {
    if (isAuthenticated) {
      loadTasks();
    } else {
      setTasks([]);
      setLoading(false);
    }
  }, [isAuthenticated, loadTasks]);

  const addTask = async (task) => {
    try {
      const newTask = await taskApi.createTask(task);
      setTasks((prev) => [...prev, newTask]);
      toast.success("Task created successfully.");
      return true;
    } catch (err) {
      toast.error("Failed to create task.");
      return false;
    }
  };

  const editTask = async (id, updatedTask) => {
    try {
      const updated = await taskApi.updateTask(id, updatedTask);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      toast.success("Task updated.");
      return true;
    } catch (err) {
      toast.error("Failed to update task.");
      return false;
    }
  };

  const removeTask = async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task deleted.");
      return true;
    } catch (err) {
      toast.error("Failed to delete task.");
      return false;
    }
  };

  const toggleTaskStatus = async (id) => {
    const task = tasks.find((t) => t._id === id);
    if (!task) return false;

    const newStatus = task.status === "pending" ? "completed" : "pending";
    return await editTask(id, { ...task, status: newStatus });
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.status === "completed";
    if (filter === "pending") return task.status === "pending";
    return true;
  });

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        loading,
        error,
        filter,
        setFilter,
        addTask,
        editTask,
        removeTask,
        toggleTaskStatus,
        loadTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
