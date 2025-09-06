import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext();

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [units, setUnits] = useState("metric"); // metric: km/kg, imperial: miles/lb

  return (
    <PreferencesContext.Provider value={{ theme, setTheme, units, setUnits }}>
      <div className={theme === "light" ? "light-theme" : "dark-theme"}>
        {children}
      </div>
    </PreferencesContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferencesContext);
