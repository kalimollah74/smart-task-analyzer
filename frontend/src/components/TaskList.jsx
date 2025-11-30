export default function TaskList({ tasks }) {
  if (!tasks.length) return <p>No tasks analyzed yet.</p>;

  const getPriorityClass = (score) => {
    if (score >= 25) return "priority-high";
    if (score >= 10) return "priority-medium";
    return "priority-low";
  };

  return (
    <div className="card">
      <h2>Analyzed Tasks</h2>
      <ul className="task-list">
        {tasks.map((task, idx) => (
          <li key={idx} className={`task-item ${getPriorityClass(task.score)}`}>
            <div className="task-header">
              <span className="task-title">{task.title}</span>
              <span className="task-score">Score: {task.score.toFixed(2)}</span>
            </div>
            <div className="task-meta">
              <span>Due: {task.due_date?.slice(0, 10)}</span>
              <span>Hours: {task.estimated_hours}</span>
              <span>Importance: {task.importance}</span>
            </div>
            <p className="task-explanation">{task.explanation}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
