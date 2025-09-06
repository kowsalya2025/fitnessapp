export default function FitnessSummary({ logs, units }) {
  if (logs.length === 0) return <p>No activity logged yet.</p>;

  return (
    <div className="fitness-summary">
      <h3>Activity Log</h3>
      {logs.map((log, idx) => (
        <div key={idx} className="log-card">
          <p><strong>Date:</strong> {log.date}</p>
          <p>Steps: {log.steps}</p>
          <p>Calories: {log.calories}</p>
          <p>Exercise: {log.exercise}</p>
          <p>
            Units: {units === "metric" ? "km/kg" : "miles/lb"}
          </p>
        </div>
      ))}
    </div>
  );
}
