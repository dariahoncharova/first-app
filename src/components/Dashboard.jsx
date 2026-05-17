import { isCompletedToday, calculateStreak } from "../utils/streaks";

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center gap-1">
      <span className={`text-4xl font-bold ${color}`}>{value}</span>
      <span className="text-sm text-gray-500">{label}</span>
    </div>
  );
}

export default function Dashboard({ habits }) {
  const total = habits.length;
  const doneToday = habits.filter(isCompletedToday).length;
  const bestStreak = habits.length > 0 ? Math.max(...habits.map(calculateStreak)) : 0;
  const onStreak = habits.filter((h) => calculateStreak(h) > 0).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <StatCard label="Total Habits" value={total} color="text-indigo-600" />
      <StatCard label="Done Today" value={doneToday} color="text-green-600" />
      <StatCard label="Best Streak" value={bestStreak} color="text-orange-500" />
      <StatCard label="On a Streak" value={onStreak} color="text-pink-500" />
    </div>
  );
}
