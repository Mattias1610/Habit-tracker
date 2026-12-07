import { Add, Remove } from '@mui/icons-material'
import { Box, Card, CardContent, Checkbox, IconButton, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useHabits } from '../context/HabitsContext'
import { getCurrentStreak, getValue } from '../utils/stats'
import LastDays from './LastDays'
import StreakChip from './StreakChip'

export default function TodayItem({ habit, today }) {
  const { checkins, setCheckin } = useHabits()

  const value = getValue(checkins, habit.id, today)

  const done = value >= habit.target
  
  const streak = getCurrentStreak(habit, checkins, today)

  return (
    <Card variant="outlined" sx={{ bgcolor: done ? 'action.hover' : 'background.paper' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', '&:last-child': { pb: 2 } }}>
        {habit.target === 1 ? (
          <Checkbox
            checked={done}
            onChange={() => setCheckin(habit.id, today, done ? 0 : 1)}
            slotProps={{ input: { 'aria-label': `${habit.title} done today` } }}
          />
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              onClick={() => setCheckin(habit.id, today, value - 1)}
              disabled={value === 0}
              aria-label={`Decrease ${habit.title}`}
            >
              <Remove />
            </IconButton>
            <Typography sx={{ minWidth: 48, textAlign: 'center', fontWeight: 700 }}>
              {value}/{habit.target}
            </Typography>
            <IconButton onClick={() => setCheckin(habit.id, today, value + 1)} aria-label={`Increase ${habit.title}`}>
              <Add />
            </IconButton>
          </Box>
        )}

        <Box sx={{ flexGrow: 1, minWidth: 140 }}>
          <Typography
            component={Link}
            to={`/habits/${habit.id}`}
            sx={{ display: 'block', fontWeight: 600, color: 'text.primary', textDecoration: done ? 'line-through' : 'none' }}
          >
            {habit.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {habit.category}
            {habit.target > 1 && ` · ${habit.target} ${habit.unit || 'times'} a day`}
          </Typography>
        </Box>

        <LastDays habit={habit} days={7} />
        <StreakChip streak={streak} />
      </CardContent>
    </Card>
  )
}
