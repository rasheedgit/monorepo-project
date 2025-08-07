import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", // backend URL
});

export const getTasks = () => API.get("/tasks");
export const addTask = (task) => API.post("/tasks", { task });
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
