import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import EmptyState from '../components/EmptyState'
import ProgressBar from '../components/ProgressBar'
import TodayItem from '../components/TodayItem'
import { useHabits } from '../context/HabitsContext'
import { formatDate, getToday } from '../utils/dates'
import { isDone, isScheduled } from '../utils/stats'

export default function TodayPage() {
  const { habits, checkins, loadSampleData } = useHabits()
  const today = getToday()

  const todayHabits = habits.filter((habit) => habit.status === 'active' && isScheduled(habit, today))
  const doneCount = todayHabits.filter((habit) => isDone(habit, checkins, today)).length
  const percent = todayHabits.length > 0 ? Math.round((doneCount / todayHabits.length) * 100) : 0

  return (
    <>
      <Typography variant="h4" component="h1">
        Today
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {formatDate(today)}
      </Typography>

      {habits.length === 0 ? (
        <EmptyState title="No habits yet" text="Add your first habit to start tracking it every day.">
          <Button component={Link} to="/habits" variant="contained">
            Add a habit
          </Button>
          <Button onClick={loadSampleData}>Load sample data</Button>
        </EmptyState>
      ) : todayHabits.length === 0 ? (
        <EmptyState title="Nothing planned for today" text="None of your active habits are scheduled today.">
          <Button component={Link} to="/habits">
            Go to habits
          </Button>
        </EmptyState>
      ) : (
        <>
          <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>Progress</Typography>
              <Typography color="text.secondary">
                {doneCount} of {todayHabits.length} done
              </Typography>
            </Box>
            <ProgressBar value={percent} label="Today's progress" />
          </Paper>

          {doneCount === todayHabits.length && (
            <Alert severity="success" sx={{ mb: 2 }}>
              All habits done for today. Nice work!
            </Alert>
          )}

          <Stack spacing={2}>
            {todayHabits.map((habit) => (
              <TodayItem key={habit.id} habit={habit} today={today} />
            ))}
          </Stack>
        </>
      )}
    </>
  )
}
