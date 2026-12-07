import { Box } from '@mui/material'
import { useHabits } from '../context/HabitsContext'
import { addDays, formatDate, getToday } from '../utils/dates'
import { getValue, isScheduled } from '../utils/stats'

export default function LastDays({ habit, days = 7 }) {
  const { checkins } = useHabits()
  const today = getToday()

  const dates = []
  for (let i = days - 1; i >= 0; i--) {
    dates.push(addDays(today, -i))
  }

  const doneCount = dates.filter((date) => getValue(checkins, habit.id, date) >= habit.target).length

  return (
    <Box
      role="img"
      aria-label={`Done on ${doneCount} of the last ${days} days`}
      sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        
      {dates.map((date) => {
        const value = getValue(checkins, habit.id, date)
        let color = 'transparent' 
        let status = 'not planned'

        if (isScheduled(habit, date)) {
          if (value >= habit.target) {
            color = 'primary.main'
            status = 'done'
          } else if (value > 0) {
            color = 'primary.light'
            status = 'partly done'
          } else {
            color = 'action.disabledBackground'
            status = date === today ? 'not done yet' : 'missed'
          }
        }

        return (
          <Box
            key={date}
            title={`${formatDate(date, { day: 'numeric', month: 'short' })}: ${status}`}
            sx={{
              width: 14,
              height: 14,
              borderRadius: '4px',
              bgcolor: color,
              border: '1px solid',
              borderColor: color === 'transparent' ? 'divider' : 'transparent',
            }}
          />
        )
      })}
    </Box>
  )
}
