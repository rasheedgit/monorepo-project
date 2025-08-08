import axios from "axios";

const API = axios.create({
  baseURL: "https://monorepo-project.onrender.com",
});

export const getTasks = () => API.get("/tasks");
export const addTask = (task) => API.post("/tasks", { task });
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
