import { useState } from "react";

export default function FitnessForm({ onLog }) {
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [exercise, setExercise] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!steps && !calories && !exercise) return;
    onLog({
      steps: Number(steps),
      calories: Number(calories),
      exercise,
      date: new Date().toLocaleString(),
    });
    setSteps("");
    setCalories("");
    setExercise("");
  };

  return (
    <form onSubmit={handleSubmit} className="fitness-form">
      <input
        type="number"
        placeholder="Steps"
        value={steps}
        onChange={(e) => setSteps(e.target.value)}
      />
      <input
        type="number"
        placeholder="Calories"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />
      <input
        type="text"
        placeholder="Exercise"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />
      <button type="submit">Log</button>
    </form>
  );
}
