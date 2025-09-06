import { useState, useEffect } from "react";
import { PreferencesProvider, usePreferences } from "./context/PreferencesContext";
import { useWindowSize } from "./hooks/useWindowSize";
import FitnessForm from "./components/FitnessForm";
import FitnessSummary from "./components/FitnessSummary";
import PreferencesSelector from "./components/PreferencesSelector";

function AppContent() {
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("fitness-logs");
    return saved ? JSON.parse(saved) : [];
  });

  const { units } = usePreferences();
  const { width } = useWindowSize();

  // Save logs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("fitness-logs", JSON.stringify(logs));
  }, [logs]);

  // Reminder every hour
  useEffect(() => {
    const reminder = setInterval(() => {
      alert("⏰ Time to log your activity!");
    }, 3600000); // 1 hr
    return () => clearInterval(reminder);
  }, []);

  const handleLog = (entry) => {
    setLogs([entry, ...logs]);
  };

  return (
    <div className="app">
      <h1>Fitness Tracker</h1>
      <PreferencesSelector />
      <FitnessForm onLog={handleLog} />
      <p><strong>Layout:</strong> {width < 768 ? "Mobile" : "Desktop"}</p>
      <FitnessSummary logs={logs} units={units} />
    </div>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <AppContent />
    </PreferencesProvider>
  );
}
