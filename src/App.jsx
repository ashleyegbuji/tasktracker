import { useState } from "react";

function App() {
  // --- TASK STATE ---
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  // --- FORM INPUTS ---
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  // --- ADD NEW TASK ---
  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Please enter a task title.");

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      status: "Pending",
      dueDate,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setPriority("Low");
    setDueDate("");
  };

  // --- MARK TASK AS DONE ---
  const markAsDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    );
  };

  // --- FILTER TASKS ---
  const filteredTasks = tasks.filter((task) =>
    filter === "All" ? true : task.status === filter
  );

  // --- SORT BY PRIORITY THEN DATE ---
  const sortedTasks = filteredTasks.sort((a, b) => {
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    if (priorityOrder[b.priority] !== priorityOrder[a.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return 0;
  });

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🧾 Task Tracker</h1>

      {/* ADD TASK FORM */}
      <form onSubmit={addTask} style={styles.form}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={styles.select}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Add Task
        </button>
      </form>

      {/* FILTER */}
      <div style={styles.filter}>
        <label>Filter by Status: </label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
      </div>

      {/* TASK LIST */}
      <ul style={styles.list}>
        {sortedTasks.map((task) => (
          <li key={task.id} style={styles.taskCard}>
            <h3>
              {task.title}{" "}
              <span style={styles.priority(task.priority)}>
                {task.priority}
              </span>
            </h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            {task.dueDate && <p>Due: {task.dueDate}</p>}
            {task.status !== "Done" && (
              <button
                onClick={() => markAsDone(task.id)}
                style={styles.doneButton}
              >
                Mark as Done
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// --- INLINE STYLES ---
const styles = {
  container: {
    width: "90%",
    maxWidth: "700px",
    margin: "20px auto",
    fontFamily: "Arial",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    height: "80px",
  },
  select: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  taskCard: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  priority: (level) => ({
    color:
      level === "High"
        ? "red"
        : level === "Medium"
        ? "orange"
        : "green",
    fontSize: "14px",
  }),
  doneButton: {
    padding: "8px 12px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  filter: {
    marginBottom: "15px",
  },
};

