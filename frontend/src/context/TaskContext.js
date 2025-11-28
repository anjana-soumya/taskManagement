import { createContext, useState, useEffect, useCallback } from "react";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  completeTask
} from "../api/taskApi";

export const TaskContext = createContext();

const INITIAL_FILTERS = {
  mood: "All",
  status: "All"
};

const normalizeDeadline = (deadline) => {
  if (!deadline) return undefined;
  const stringDeadline =
    typeof deadline === "string" ? deadline : new Date(deadline).toISOString();
  const value =
    stringDeadline.length === 10 ? `${stringDeadline}T00:00:00` : stringDeadline;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
};

const sanitizeTaskPayload = (task) => {
  const payload = { ...task };
  if (!payload.deadline) {
    delete payload.deadline;
  } else {
    payload.deadline = normalizeDeadline(payload.deadline);
    if (!payload.deadline) {
      delete payload.deadline;
    }
  }
  return payload;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isMutating, setIsMutating] = useState(false);

  const handleError = (err, fallbackMessage) => {
    setError(err.response?.data?.error ?? fallbackMessage);
  };

  const loadTasks = useCallback(async (activeFilters = INITIAL_FILTERS) => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (activeFilters.mood !== "All") {
        params.mood = activeFilters.mood;
      }
      if (activeFilters.status !== "All") {
        params.completed = activeFilters.status === "Completed";
      }

      const res = await getTasks(params);
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.error ?? "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks(filters);
  }, [filters, loadTasks]);

  const createTask = async (task) => {
    setIsMutating(true);
    try {
      const payload = sanitizeTaskPayload(task);
      const res = await addTask(payload);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      handleError(err, "Unable to create task");
      throw err;
    } finally {
      setIsMutating(false);
    }
  };

  const modifyTask = async (taskId, updates) => {
    setIsMutating(true);
    try {
      const payload = sanitizeTaskPayload(updates);
      const res = await updateTask(taskId, payload);
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.data : t)));
    } catch (err) {
      handleError(err, "Unable to update task");
    } finally {
      setIsMutating(false);
    }
  };

  const toggleTaskCompletion = async (taskId, completed) => {
    setIsMutating(true);
    try {
      const res = completed
        ? await completeTask(taskId)
        : await updateTask(taskId, { completed: false });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.data : t)));
    } catch (err) {
      handleError(err, "Unable to toggle task");
    } finally {
      setIsMutating(false);
    }
  };

  const removeTask = async (taskId) => {
    setIsMutating(true);
    try {
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch (err) {
      handleError(err, "Unable to delete task");
    } finally {
      setIsMutating(false);
    }
  };

  const updateFilters = (nextFilters) => setFilters(nextFilters);
  const resetFilters = () => setFilters(INITIAL_FILTERS);
  const refreshTasks = () => loadTasks(filters);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        isMutating,
        filters,
        createTask,
        modifyTask,
        removeTask,
        toggleTaskCompletion,
        updateFilters,
        resetFilters,
        refreshTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
