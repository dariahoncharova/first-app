import { useState, useEffect } from "react";
import { loadHabits, saveHabits } from "./utils/storage";
import { getTodayString } from "./utils/streaks";
import Dashboard from "./components/Dashboard";
import AddHabitForm from "./components/AddHabitForm";
import HabitList from "./components/HabitList";

export default function App() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    setHabits(loadHabits());
  }, []);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  function addHabit(name) {
    const newHabit = {
      id: Date.now().toString(),
      name,
      createdAt: getTodayString(),
      completions: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  }

  function toggleCompletion(id) {
    const today = getTodayString();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const done = h.completions.includes(today);
        return {
          ...h,
          completions: done
            ? h.completions.filter((d) => d !== today)
            : [...h.completions, today],
        };
      })
    );
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Habit Tracker</h1>
          <p className="text-gray-500 mt-1">Build streaks, one day at a time</p>
        </div>

        <Dashboard habits={habits} />
        <AddHabitForm onAdd={addHabit} />
        <HabitList habits={habits} onToggle={toggleCompletion} onDelete={deleteHabit} />
      </div>
    </div>
  );
}
