# Habit Tracker

A simple web app I built for tracking daily habits. You can create your own habits, check them off each day, and keep track of your streaks and weekly progress.

Made with React, Vite, React Router, and Material UI. There's no backend—everything is saved directly in your browser using `localStorage`.

## How to Run It

You'll need Node.js 22.22 or newer installed. Clone the repo and run:

```bash
npm install
npm run dev   # starts the dev server 
npm run build # creates a production build
npm run lint  
```

If you want to test the app quickly without adding everything from scratch, just click **Load sample data** on the Today page when your list is empty.

## Features

- Create habits with a name, category, schedule (either every day or specific days of the week), and a daily target (like 8 glasses of water)
- Check habits off on the Today page, or use the `+` and `−` buttons to count up to your target
- See your progress over the last 7 days right on the Today page
- Track your current streak, best streak, 30-day completion rate, and total days completed
- **Weekly view:** a table showing every day of the week, your overall weekly progress, and buttons to jump between previous and next weeks
- Edit, pause, resume, archive, restore, or delete habits (deleting asks for confirmation first)
- Filter habits by Active, Paused, or Archived (the app remembers your last selected filter)
- Works on mobile: the navigation menu moves into a drawer on smaller screens

## Pages

| Route | Page |
| --- | --- |
| `/` | **Today:** habits scheduled for today and your daily progress |
| `/week` | **Week:** a full table with every day of the week |
| `/habits` | **Habits:** manage your habits (add, edit, pause, archive, delete) |
| `/habits/:id` | **Habit Details:** stats and a 30-day history for a single habit |

Any other URL shows the Today page

## How the Data Works

All the app's state is kept in a single Context (`HabitsContext.jsx`) powered by `useReducer`, and every change is saved to `localStorage` using a `useEffect`.

```js
{
  habits: [
    { 
      id, 
      title, 
      category, 
      frequency: 'daily' | 'custom', 
      days: [1, 3, 5],
      target: 8, 
      unit: 'glasses', 
      status: 'active' | 'paused' | 'archived', 
      createdAt: '2026-12-01' 
    }
  ],
  checkins: {
    habitId: { '2026-12-05': 8, '2026-12-06': 3 } // how much was done each day
  }
}
```

Only the raw check-ins are saved. Streaks and percentages are calculated on the fly from those check-ins (in `src/utils/stats.js`), so the stats stay accurate even if you go back and edit a previous day.

Dates are saved as `"YYYY-MM-DD"` strings in local time. I avoided `toISOString()` because it converts dates to UTC, which can accidentally log things on the wrong day late at night.

**Streak rules:** A streak counts consecutive scheduled days where you reached your target. Days when a habit isn't scheduled (like Tuesday for a Mon/Wed/Fri habit) are skipped. Also, if you haven't finished today's habit yet, your streak won't break until the day is actually over.

## Project Structure

```
src/
├── App.jsx             # app routes
├── theme.js            # Material UI theme setup
├── context/
│   └── HabitsContext.jsx  
├── hooks/
│   └── useLocalStorage.jsx # custom useState hook synced with localStorage
├── components/         # Layout, HabitForm, HabitCard, TodayItem, LastDays,
│                       # StreakChip, ProgressBar, StatCard, EmptyState, ConfirmDialog
├── pages/              # TodayPage, WeekPage, HabitsPage, HabitDetailsPage
└── utils/
    ├── dates.js        # local date helpers
    ├── stats.js        # streaks, completion rates, and weekly stats
    ├── sampleData.js   # sample habits for testing
    └── constants.js
```

## Project Requirements Covered

- 4 routes with React Router (using nested routes with `Layout` and `Outlet`)
- Reusable components: `EmptyState`, `ConfirmDialog`, `StreakChip`, `ProgressBar`, `LastDays`, `StatCard`
- Controlled form with validation (`HabitForm`): required name (max 40 characters, no duplicates), required category, at least one day selected for custom schedules, and a target between 1 and 100
- Custom hooks: `useLocalStorage` and `useHabits`
- Global state managed with Context + `useReducer`
- Responsive layout with Material UI
- Empty states (no habits yet, nothing planned today), feedback messages (snackbars, "all done" alert), and error handling (form validation errors, missing habit IDs, corrupted `localStorage` data)

## Known Limitations

- Data is only stored locally in one browser (no cloud sync)
- Pausing a habit still counts its scheduled days as missed, which breaks the current streak
- Changing a habit's schedule recalculates past stats using the new days
- No notifications or reminders
