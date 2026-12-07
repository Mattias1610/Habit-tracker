import { Archive, Delete, Edit, Pause, PlayArrow, Unarchive } from '@mui/icons-material'
import { Box, Card, CardActions, CardContent, Chip, IconButton, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useHabits } from '../context/HabitsContext'
import { getToday } from '../utils/dates'
import { describeFrequency, getCompletionRate, getCurrentStreak } from '../utils/stats'
import ProgressBar from './ProgressBar'
import StreakChip from './StreakChip'

export default function HabitCard({ habit, onEdit, onDelete, onMessage }) {
  const { checkins, setStatus } = useHabits()
  const today = getToday()
  const streak = getCurrentStreak(habit, checkins, today)
  const rate = getCompletionRate(habit, checkins, today)

  function changeStatus(status, message) {
    setStatus(habit.id, status)
    onMessage(message)
  }

  return (
    <Card variant="outlined">
      <CardContent sx={{ pb: 0 }}>
        <Typography variant="h6" component={Link} to={`/habits/${habit.id}`} sx={{ color: 'text.primary' }}>
          {habit.title}</Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 1, flexWrap: 'wrap' }}>
          <Chip label={habit.category} size="small" />
          <Chip label={describeFrequency(habit)} size="small" variant="outlined" />
          {habit.target > 1 && (
            <Chip label={`${habit.target} ${habit.unit || 'times'} / day`} size="small" variant="outlined" />
          )}
          <StreakChip streak={streak} />
        </Stack>

        <Box sx={{ mt: 2, maxWidth: 320 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Last 30 days: {rate === null ? '–' : `${rate}%`}
          </Typography>
          <ProgressBar value={rate ?? 0} label="Completion in the last 30 days" height={8} />
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end' }}>
        {habit.status !== 'archived' && (
          <IconButton aria-label="Edit" onClick={() => onEdit(habit)}>
            <Edit />


          </IconButton>
        )}
        {habit.status === 'active' && (
          <IconButton aria-label="Pause" onClick={() => changeStatus('paused', 'Habit paused')}>
            <Pause />
          </IconButton>
        )}
        {habit.status === 'paused' && (
          <IconButton aria-label="Resume" onClick={() => changeStatus('active', 'Habit resumed')}>
            <PlayArrow />

          </IconButton>
        )}
        {habit.status === 'archived' ? (
          <IconButton aria-label="Restore" onClick={() => changeStatus('active', 'Habit restored')}>
            <Unarchive />

          </IconButton>
        ) : (
          <IconButton aria-label="Archive" onClick={() => changeStatus('archived', 'Habit archived')}>
            <Archive />
          </IconButton>

        )}


        <IconButton aria-label="Delete" color="error" onClick={() => onDelete(habit)}>
          <Delete />
        </IconButton>
      </CardActions>

    </Card>
  )
}
