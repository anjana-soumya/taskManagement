import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL ?? "http://localhost:5000/api";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export const getTasks = (filters = {}) => client.get("/tasks", { params: filters });

export const addTask = (taskData) => client.post("/tasks", taskData);

export const updateTask = (taskId, updates) =>
  client.put(`/tasks/${taskId}`, updates);

export const deleteTask = (taskId) => client.delete(`/tasks/${taskId}`);

export const completeTask = (taskId) =>
  client.patch(`/tasks/${taskId}/complete`);
