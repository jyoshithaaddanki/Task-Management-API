
import { useEffect, useState } from "react";
import "./App.css";

const API = "https://task-management-api-kine.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchTasks() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : data.tasks || data.data || []);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function addTask(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) throw new Error("Could not add task");

      setTitle("");
      setDescription("");
      await fetchTasks();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateTask(id, status) {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  }

  async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  }

  const completed = tasks.filter(t => t.status?.toLowerCase() === "completed").length;
  const pending = tasks.filter(t => !t.status || t.status.toLowerCase() === "pending").length;
  const progress = tasks.filter(t => t.status?.toLowerCase() === "in progress").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow.</h2>
        <p className="menu-title">WORKSPACE</p>
        <div className="active-menu">▦ Dashboard</div>
        <div className="menu-item">✓ My Tasks</div>
        <div className="menu-item">◷ Activity</div>
        <div className="sidebar-bottom">Stay organized.<br />Stay productive.</div>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Manage your work efficiently.</p>
          </div>
          <div className="profile">J</div>
        </header>

        <section className="welcome">
          <div>
            <h2>Hello, Welcome Back! 👋</h2>
            <p>Plan your day. Complete your goals. Make progress.</p>
          </div>
          <span>✨ Your productivity space</span>
        </section>

        <section className="stats">
          <div className="stat-card"><p>Total Tasks</p><h2>{tasks.length}</h2><span>All tasks</span></div>
          <div className="stat-card"><p>Pending</p><h2>{pending}</h2><span>Waiting to start</span></div>
          <div className="stat-card"><p>In Progress</p><h2>{progress}</h2><span>Currently working</span></div>
          <div className="stat-card"><p>Completed</p><h2>{completed}</h2><span>Successfully done</span></div>
        </section>

        <section className="content">
          <div className="form-card">
            <h2>＋ Create New Task</h2>
            <form onSubmit={addTask}>
              <label>Task Title</label>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter task title" required />
              <label>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Enter task description" />
              <button disabled={loading}>{loading ? "Adding..." : "＋ Add Task"}</button>
            </form>
          </div>

          <div className="tasks-card">
            <div className="tasks-heading">
              <h2>My Tasks</h2>
              <span>{tasks.length} Tasks</span>
            </div>

            {tasks.length === 0 ? (
              <div className="empty"><h3>No tasks yet!</h3><p>Create your first task to get started.</p></div>
            ) : (
              tasks.map(task => (
                <div className="task-item" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description"}</p>
                    <select value={task.status || "Pending"} onChange={e => updateTask(task._id, e.target.value)}>
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                  <button className="delete-btn" onClick={() => deleteTask(task._id)}>Delete</button>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
