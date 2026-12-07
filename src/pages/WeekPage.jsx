import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import EmptyState from '../components/EmptyState'
import ProgressBar from '../components/ProgressBar'
import { useHabits } from '../context/HabitsContext'
import { addDays, formatDate, getMonday, getToday, getWeekDays } from '../utils/dates'
import { getValue, getWeekStats, isScheduled } from '../utils/stats'

export default function WeekPage() {
  const { habits, checkins, setCheckin } = useHabits()
  const today = getToday()
  const thisMonday = getMonday(today)
  const [monday, setMonday] = useState(thisMonday)

  const days = getWeekDays(monday)
  const activeHabits = habits.filter((habit) => habit.status === 'active')

  // totals for the whole week
  let planned = 0
  let done = 0
  for (const habit of activeHabits) {
    const stats = getWeekStats(habit, checkins, days)
    planned += stats.planned
    done += stats.done
  }
  const percent = planned > 0 ? Math.round((done / planned) * 100) : 0

  function toggle(habit, date) {
    const value = getValue(checkins, habit.id, date)
    setCheckin(habit.id, date, value >= habit.target ? 0 : habit.target)
  }

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1">
            Week
          </Typography>
          <Typography color="text.secondary">
            {formatDate(days[0], { day: 'numeric', month: 'short' })} –{' '}
            {formatDate(days[6], { day: 'numeric', month: 'short', year: 'numeric' })}
          </Typography>
        </Box>
        <Box>
          <IconButton onClick={() => setMonday(addDays(monday, -7))} aria-label="Previous week">
            <ChevronLeft />
          </IconButton>
          <Button onClick={() => setMonday(thisMonday)} disabled={monday === thisMonday}>
            This week
          </Button>
          <IconButton onClick={() => setMonday(addDays(monday, 7))} disabled={monday === thisMonday} aria-label="Next week">
            <ChevronRight />
          </IconButton>
        </Box>
      </Box>

      {activeHabits.length === 0 ? (
        <EmptyState title="No active habits" text="Add a habit on the Habits page to see your week here." />
      ) : (
        <>
          <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>Weekly progress</Typography>
              <Typography color="text.secondary">
                {done} of {planned} done ({percent}%)
              </Typography>
            </Box>
            <ProgressBar value={percent} label="Weekly progress" />
          </Paper>

          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Habit</TableCell>
                  {days.map((date) => (
                    <TableCell key={date} align="center" sx={{ fontWeight: date === today ? 700 : 400 }}>
                      {formatDate(date, { weekday: 'short' })}
                      <br />
                      {formatDate(date, { day: 'numeric' })}
                    </TableCell>
                  ))}
                  <TableCell align="center">Done</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {activeHabits.map((habit) => {
                  const stats = getWeekStats(habit, checkins, days)
                  return (
                    <TableRow key={habit.id}>
                      <TableCell component="th" scope="row">
                        {habit.title}
                      </TableCell>
                      {days.map((date) => (
                        <TableCell key={date} align="center" padding="none">
                          {isScheduled(habit, date) ? (
                            <Checkbox
                              checked={getValue(checkins, habit.id, date) >= habit.target}
                              onChange={() => toggle(habit, date)}
                              disabled={date > today}
                              slotProps={{ input: { 'aria-label': `${habit.title}, ${formatDate(date)}` } }}
                            />
                          ) : (
                            <Typography color="text.disabled">–</Typography>
                          )}
                        </TableCell>
                      ))}
                      <TableCell align="center">
                        {stats.done}/{stats.planned}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            "–" means the habit is not planned on that day.
          </Typography>
        </>
      )}
    </>
  )
}
