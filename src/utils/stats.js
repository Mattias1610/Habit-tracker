import { addDays, DAY_NAMES, fromKey } from './dates'


export function getValue(checkins, habitId, date) {
  return checkins[habitId]?.[date] || 0
}

export function isDone(habit, checkins, date) {
  return getValue(checkins, habit.id, date) >= habit.target
}

export function isScheduled(habit, date) {
  if (date < habit.createdAt) return false
  if (habit.frequency === 'daily') return true
  return habit.days.includes(fromKey(date).getDay())
}

export function getCurrentStreak(habit, checkins, today) {
  let streak = 0
  let date = today

  if (isScheduled(habit, today) && !isDone(habit, checkins, today)) {
    date = addDays(today, -1)
  }

  while (date >= habit.createdAt) {
    if (isScheduled(habit, date)) {
      if (isDone(habit, checkins, date)) streak++
      else break
    }
    date = addDays(date, -1)
  }
  return streak
}

export function getBestStreak(habit, checkins, today) {
  let best = 0
  let current = 0

  for (let date = habit.createdAt; date <= today; date = addDays(date, 1)) {
    if (!isScheduled(habit, date)) continue

    if (isDone(habit, checkins, date)) {
      current++
      best = Math.max(best, current)
    } else if (date !== today) {
      current = 0
    }
  }
  return best
}

export function getCompletionRate(habit, checkins, today, days = 30) {
  let planned = 0
  let done = 0

  for (let i = 0; i < days; i++) {
    const date = addDays(today, -i)
    if (!isScheduled(habit, date)) continue

    const finished = isDone(habit, checkins, date)
    if (date === today && !finished) continue 

    planned++
    if (finished) done++
  }

  return planned === 0 ? null : Math.round((done / planned) * 100)
}

export function getTotalDone(habit, checkins) {
  const values = Object.values(checkins[habit.id] || {})
  return values.filter((value) => value >= habit.target).length
}

export function getWeekStats(habit, checkins, weekDays) {
  const planned = weekDays.filter((date) => isScheduled(habit, date))
  const done = planned.filter((date) => isDone(habit, checkins, date))
  return { planned: planned.length, done: done.length }
}

export function describeFrequency(habit) {
  if (habit.frequency === 'daily' || habit.days.length === 7) return 'Every day'
  const order = [1, 2, 3, 4, 5, 6, 0]
  return order
    .filter((day) => habit.days.includes(day))
    .map((day) => DAY_NAMES[day])
    .join(', ')
}
