import { isCompletedToday, calculateStreak } from "../utils/streaks";

export default function HabitCard({ habit, onToggle, onDelete }) {
  const done = isCompletedToday(habit);
  const streak = calculateStreak(habit);

  return (
    <div
      className={`flex items-center gap-4 bg-white rounded-2xl shadow-sm px-5 py-4 border-l-4 transition-colors ${
        done ? "border-green-500" : "border-transparent"
      }`}
    >
      <button
        onClick={() => onToggle(habit.id)}
        aria-label={done ? "Mark incomplete" : "Mark complete"}
        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
          done
            ? "bg-green-500 border-green-500 text-white"
            : "border-gray-300 hover:border-green-400"
        }`}
      >
        {done && (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span className={`flex-1 text-base font-medium ${done ? "text-gray-400 line-through" : "text-gray-800"}`}>
        {habit.name}
      </span>

      <span className="text-sm font-semibold text-orange-500 flex items-center gap-1">
        🔥 {streak}
      </span>

      <button
        onClick={() => onDelete(habit.id)}
        aria-label="Delete habit"
        className="text-gray-300 hover:text-red-400 transition-colors ml-1"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
