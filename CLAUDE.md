# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server (localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run lint       # run ESLint
```

There are no tests configured in this project.

## Git Workflow

After every meaningful change, commit and push to GitHub:

```bash
git add <specific files>
git commit -m "short description of what changed and why"
git push
```

- Stage specific files rather than `git add .` to avoid committing build artifacts or secrets.
- Commit messages should describe *what* changed and *why* (not just "update files").
- Always push after committing so the remote is always up to date.

## Architecture

This is a React 19 + Vite habit tracker with Tailwind CSS for styling. All state is persisted to `localStorage` under the key `habit-tracker-v1` — there is no backend.

**Data flow:** `App.jsx` owns all state. It loads habits from `localStorage` on mount and saves back on every change. It passes habits and mutation handlers (`addHabit`, `toggleCompletion`, `deleteHabit`) down as props.

**Habit data shape:**
```js
{ id: string, name: string, createdAt: "YYYY-MM-DD", completions: ["YYYY-MM-DD", ...] }
```

**Key utilities (`src/utils/`):**
- `storage.js` — `loadHabits` / `saveHabits` wrapping `localStorage`
- `streaks.js` — `calculateStreak` (counts consecutive days ending today or yesterday), `isCompletedToday`, `getTodayString`

**Components (`src/components/`):**
- `Dashboard` — 4 stat cards (total, done today, best streak, on a streak); reads habits but has no mutations
- `AddHabitForm` — controlled input; calls `onAdd(name)` on submit
- `HabitList` — maps habits to `HabitCard`; shows empty state when list is empty
- `HabitCard` — toggle completion button, name with strikethrough when done, streak count, delete button

All dates are `YYYY-MM-DD` UTC strings. `calculateStreak` uses `Set` lookups and walks backwards from today.
