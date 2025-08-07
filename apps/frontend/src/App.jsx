import { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const fetchTasks = async () => {
    const { data } = await getTasks();
    setTasks(data);
  };

  const handleAdd = async () => {
    if (!newTask.trim()) return;
    await addTask(newTask);
    setNewTask("");
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ ...styles.container, background: darkMode ? "var(--bg-dark)" : "var(--bg-light)", color: darkMode ? "var(--text-dark)" : "var(--text-light)" }}>
      <h1 style={styles.title}>📝 Task Manager</h1>

      {/* Dark mode toggle */}
      <button
        style={{ ...styles.toggleButton, background: darkMode ? "#ffdd57" : "#333", color: darkMode ? "#000" : "#fff" }}
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div style={styles.inputContainer}>
        <input
          type="text"
          style={styles.input}
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button style={styles.addButton} onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul style={styles.taskList}>
        {tasks.map((t) => (
          <li
            key={t._id}
            style={{
              ...styles.taskItem,
              background: darkMode ? "#333" : "#fff",
              color: darkMode ? "#ddd" : "#333",
            }}
          >
            <span>{t.task}</span>
            <button style={styles.deleteButton} onClick={() => handleDelete(t._id)}>
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// CSS Variables for light/dark mode
document.documentElement.style.setProperty("--bg-light", "#f9f9f9");
document.documentElement.style.setProperty("--bg-dark", "#1e1e1e");
document.documentElement.style.setProperty("--text-light", "#333");
document.documentElement.style.setProperty("--text-dark", "#ddd");

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "sans-serif",
    transition: "all 0.3s ease",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  toggleButton: {
    display: "block",
    margin: "0 auto 20px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  inputContainer: {
    display: "flex",
    marginBottom: "20px",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    flex: "1 1 60%",
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ddd",
    borderRadius: "5px",
    minWidth: "200px",
  },
  addButton: {
    flex: "1 1 30%",
    padding: "10px 15px",
    background: "#4cafef",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    minWidth: "80px",
  },
  taskList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  taskItem: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #eee",
    transition: "background 0.3s ease, color 0.3s ease",
  },
  deleteButton: {
    background: "#ff4d4f",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
