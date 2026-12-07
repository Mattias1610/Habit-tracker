import { Add } from '@mui/icons-material'
import { Alert, Box, Button, Snackbar, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import HabitCard from '../components/HabitCard'
import HabitForm from '../components/HabitForm'
import { useHabits } from '../context/HabitsContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

const FILTERS = [
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'archived', label: 'Archived' },
]

export default function HabitsPage() {
  const { habits, deleteHabit } = useHabits()
  const [filter, setFilter] = useLocalStorage('habitsFilter', 'active') 
  const [formOpen, setFormOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)
  const [habitToDelete, setHabitToDelete] = useState(null)
  const [message, setMessage] = useState('')

  const shownHabits = habits.filter((habit) => habit.status === filter)
  const count = (status) => habits.filter((habit) => habit.status === status).length

  function openNewForm() {
    setEditingHabit(null)
    setFormOpen(true)
  }

  function openEditForm(habit) {
    setEditingHabit(habit)
    setFormOpen(true)
  }

  function closeForm(resultMessage) {
    setFormOpen(false)
    if (resultMessage) setMessage(resultMessage)
  }

  function confirmDelete() {
    deleteHabit(habitToDelete.id)
    setHabitToDelete(null)
    setMessage('Habit deleted')
  }

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">
          Habits
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={openNewForm}>
          New habit
        </Button>
      </Box>

      <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 3, flexWrap: 'wrap' }}>
        {FILTERS.map((item) => (
          <Button
            key={item.status}
            variant={filter === item.status ? 'contained' : 'outlined'}
            onClick={() => setFilter(item.status)}
            aria-pressed={filter === item.status}
            size="small"
          >
            {item.label} ({count(item.status)})
          </Button>
        ))}
      </Stack>

      {shownHabits.length === 0 ? (
        <EmptyState
          title={`No ${filter} habits`}
          text={filter === 'active' ? 'Create a habit to start tracking it.' : undefined}
        >
          {filter === 'active' && (
            <Button variant="contained" onClick={openNewForm}>
              Create habit
            </Button>
          )}
        </EmptyState>
      ) : (
        <Stack spacing={2}>
          {shownHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onEdit={openEditForm}
              onDelete={setHabitToDelete}
              onMessage={setMessage}
            />
          ))}
        </Stack>
      )}

      {formOpen && <HabitForm habit={editingHabit} onClose={closeForm} />}

      <ConfirmDialog
        open={Boolean(habitToDelete)}
        title="Delete habit?"
        text={`"${habitToDelete?.title}" and all its check-ins will be deleted. This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setHabitToDelete(null)}
      />

      <Snackbar open={Boolean(message)} autoHideDuration={3000} onClose={() => setMessage('')}>
        <Alert severity="success" variant="filled" onClose={() => setMessage('')}>
          {message}
        </Alert>
      </Snackbar>
    </>
  )
}
