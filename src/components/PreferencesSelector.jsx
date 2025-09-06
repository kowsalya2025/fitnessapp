import { usePreferences } from "../context/PreferencesContext";

export default function PreferencesSelector() {
  const { theme, setTheme, units, setUnits } = usePreferences();

  return (
    <div className="preferences">
      <label>
        Theme: 
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>

      <label>
        Units: 
        <select value={units} onChange={(e) => setUnits(e.target.value)}>
          <option value="metric">Metric (km/kg)</option>
          <option value="imperial">Imperial (miles/lb)</option>
        </select>
      </label>
    </div>
  );
}
