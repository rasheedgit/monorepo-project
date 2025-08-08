import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

export const getTasks = () => API.get("/tasks");
export const addTask = (task) => API.post("/tasks", { task });
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
