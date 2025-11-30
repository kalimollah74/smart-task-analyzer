import axios from "axios";
import { useState } from "react";
import TaskForm from "./components/TaskForm";
import StrategyToggle from "./components/StrategyToggle";
import TaskList from "./components/TaskList";
import Loader from "./components/Loader";
import { analyzeTasksApi, suggestTasksApi } from "./api/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [analyzedTasks, setAnalyzedTasks] = useState([]);
  const [strategy, setStrategy] = useState("smart");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAddTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleBulkAdd = (bulkTasks) => {
    setTasks((prev) => [...prev, ...bulkTasks]);
  };

  const handleAnalyze = async () => {
    if (!tasks.length) {
      setError("Please add at least one task.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await analyzeTasksApi(tasks, strategy);
      setAnalyzedTasks(data.tasks);
    } catch (err) {
      setError("Failed to analyze tasks.");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggest = async () => {
    if (!tasks.length) {
      setError("Please add at least one task.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await suggestTasksApi(tasks, strategy);
      setAnalyzedTasks(data.tasks);
    } catch (err) {
      setError("Failed to get suggestions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Smart Task Analyzer</h1>
        <p className="subtitle">
          Score and prioritize your tasks based on urgency, impact, and effort.
        </p>
      </header>

      <main className="app-main">
        <section className="left-panel">
          <TaskForm onAddTask={handleAddTask} onBulkAdd={handleBulkAdd} />
        </section>

        <section className="right-panel">
          <div className="card controls-card">
            <StrategyToggle strategy={strategy} onChange={setStrategy} />

            <div className="buttons-row">
              <button onClick={handleAnalyze} className="btn-primary">
                Analyze Tasks
              </button>
              <button onClick={handleSuggest} className="btn-outline">
                Suggest Top 3
              </button>
            </div>

            {error && <p className="error-text">{error}</p>}
          </div>

          {loading ? <Loader /> : <TaskList tasks={analyzedTasks} />}
        </section>
      </main>
    </div>
  );
}

export default App;