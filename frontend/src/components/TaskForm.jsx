import { useState } from "react";
import { validateTask } from "../utils/validation";

export default function TaskForm({ onAddTask, onBulkAdd }) {
  const [task, setTask] = useState({
    title: "",
    due_date: "",
    estimated_hours: 1,
    importance: 5,
    dependencies: "",
  });

  const [jsonInput, setJsonInput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]:
        name === "estimated_hours" || name === "importance"
          ? Number(value)
          : value,
    }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const dependencies = task.dependencies
      ? task.dependencies.split(",").map((d) => d.trim())
      : [];

    const newTask = { ...task, dependencies };
    const validationError = validateTask(newTask);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    onAddTask(newTask);
    setTask({
      title: "",
      due_date: "",
      estimated_hours: 1,
      importance: 5,
      dependencies: "",
    });
  };

  const handleBulk = () => {
    try {
      const arr = JSON.parse(jsonInput);
      if (!Array.isArray(arr)) throw new Error("JSON must be an array");
      onBulkAdd(arr);
      setJsonInput("");
      setError("");
    } catch (err) {
      setError("Invalid JSON: " + err.message);
    }
  };

  return (
    <div className="card">
      <h2>Add Task</h2>
      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleAdd} className="task-form">
        <input
          type="text"
          name="title"
          placeholder="Task title"
          value={task.title}
          onChange={handleChange}
        />
        <label>
          Due date:
          <input
            type="date"
            name="due_date"
            value={task.due_date}
            onChange={handleChange}
          />
        </label>
        <label>
          Estimated hours:
          <input
            type="number"
            name="estimated_hours"
            value={task.estimated_hours}
            onChange={handleChange}
            min="1"
          />
        </label>
        <label>
          Importance (1-10):
          <input
            type="number"
            name="importance"
            value={task.importance}
            onChange={handleChange}
            min="1"
            max="10"
          />
        </label>
        <input
          type="text"
          name="dependencies"
          placeholder="Dependencies (comma separated IDs)"
          value={task.dependencies}
          onChange={handleChange}
        />
        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </form>

      <div className="bulk-input">
        <h3>Bulk Add via JSON</h3>
        <textarea
          rows="5"
          placeholder='[ { "title": "...", "due_date": "2025-11-30", ... } ]'
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
        />
        <button type="button" onClick={handleBulk} className="btn-secondary">
          Add from JSON
        </button>
      </div>
    </div>
  );
}
