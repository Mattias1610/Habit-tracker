import { ArrowBack } from '@mui/icons-material'
import { Alert, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'
import LastDays from '../components/LastDays'
import StatCard from '../components/StatCard'
import { useHabits } from '../context/HabitsContext'
import { formatDate, getToday } from '../utils/dates'
import { describeFrequency, getBestStreak, getCompletionRate, getCurrentStreak, getTotalDone } from '../utils/stats'

export default function HabitDetailsPage() {
  const { id } = useParams()
  const { habits, checkins } = useHabits()
  const habit = habits.find((h) => h.id === id)

  if (!habit) {
    return (
      <>
        <Alert severity="error" sx={{ mb: 2 }}>
          Habit not found. It may have been deleted.
        </Alert>
        <Button component={Link} to="/habits" startIcon={<ArrowBack />}>
          Back to habits
        </Button>
      </>
    )
  }

  const today = getToday()
  const rate = getCompletionRate(habit, checkins, today)

  return (
    <>
      <Button component={Link} to="/habits" startIcon={<ArrowBack />} sx={{ mb: 2 }}>
        Back to habits
      </Button>

      <Typography variant="h4" component="h1">
        {habit.title}
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 1, mb: 3, flexWrap: 'wrap' }}>
        <Chip label={habit.category} size="small" />
        <Chip label={describeFrequency(habit)} size="small" variant="outlined" />
        <Chip label={`Target: ${habit.target} ${habit.unit || (habit.target === 1 ? 'time' : 'times')} a day`} size="small" variant="outlined" />
        {habit.status !== 'active' && <Chip label={habit.status} size="small" color="warning" />}
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 6, sm: 3 }}>
          <StatCard label="Current streak" value={`${getCurrentStreak(habit, checkins, today)} days`} />
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <StatCard label="Best streak" value={`${getBestStreak(habit, checkins, today)} days`} />
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <StatCard label="Last 30 days" value={rate === null ? '–' : `${rate}%`} />
        </Grid>
        <Grid size={{ xs: 6, sm: 3 }}>
          <StatCard label="Total days done" value={getTotalDone(habit, checkins)} />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="h6" component="h2" sx={{ mb: 1.5 }}>
          Last 30 days
        </Typography>
        <LastDays habit={habit} days={30} />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          Dark green = done, light green = partly done, grey = missed, empty = not planned.
        </Typography>
      </Paper>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Tracking since {formatDate(habit.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })}
      </Typography>
    </>
  )
}
