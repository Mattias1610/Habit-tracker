import { addDays } from './dates'
import { isScheduled } from './stats'

export function createSampleData(today) {
  const daysAgo = (n) => addDays(today, -n)

  const habits = [
    { id: 'sample-1', title: 'Drink water', category: 'Health', frequency: 'daily', days: [], target: 8, unit: 'glasses', status: 'active', createdAt: daysAgo(40) },
    { id: 'sample-2', title: 'Morning run', category: 'Fitness', frequency: 'custom', days: [1, 3, 5], target: 1, unit: '', status: 'active', createdAt: daysAgo(40) },
    { id: 'sample-3', title: 'Read', category: 'Learning', frequency: 'daily', days: [], target: 20, unit: 'pages', status: 'active', createdAt: daysAgo(30) },
    { id: 'sample-4', title: 'Meditate', category: 'Mind', frequency: 'daily', days: [], target: 1, unit: '', status: 'active', createdAt: daysAgo(25) },
    { id: 'sample-5', title: 'Practice guitar', category: 'Other', frequency: 'custom', days: [2, 4, 6], target: 1, unit: '', status: 'paused', createdAt: daysAgo(35) },
    { id: 'sample-6', title: 'No sugar', category: 'Health', frequency: 'daily', days: [], target: 1, unit: '', status: 'archived', createdAt: daysAgo(40) },
  ]

  const checkins = {}
  for (const habit of habits) {
    checkins[habit.id] = {}
    for (let i = 1; i <= 40; i++) {
      const date = daysAgo(i)
      if (isScheduled(habit, date) && (i <= 5 || Math.random() < 0.75)) {
        checkins[habit.id][date] = habit.target
      }
    }
  }
  checkins['sample-1'][today] = 5 

  return { habits, checkins }
}
