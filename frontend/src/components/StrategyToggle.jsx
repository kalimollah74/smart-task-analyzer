export default function StrategyToggle({ strategy, onChange }) {
  return (
    <div className="strategy-toggle">
      <label>Sorting Strategy:</label>
      <select value={strategy} onChange={(e) => onChange(e.target.value)}>
        <option value="fastest">Fastest Wins</option>
        <option value="impact">High Impact</option>
        <option value="deadline">Deadline Driven</option>
        <option value="smart">Smart Balance</option>
      </select>
    </div>
  );
}
