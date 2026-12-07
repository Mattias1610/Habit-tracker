
export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function toKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function getToday() {
  return toKey(new Date())
}

export function addDays(key, amount) {
  const date = fromKey(key)
  date.setDate(date.getDate() + amount)
  return toKey(date)
}

export function getMonday(key) {
  const day = fromKey(key).getDay() 
  const diff = day === 0 ? -6 : 1 - day
  return addDays(key, diff)
}

export function getWeekDays(mondayKey) {
  const days = []
  for (let i = 0; i < 7; i++) {
    days.push(addDays(mondayKey, i))
  }
  return days
}

export function formatDate(key, options = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return fromKey(key).toLocaleDateString('en-GB', options)
}
