import { Box, Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { useHabits } from '../context/HabitsContext'
import { CATEGORIES } from '../utils/constants'
import { DAY_NAMES } from '../utils/dates'

const emptyForm = { title: '', category: '', frequency: 'daily', days: [], target: '1', unit: '' }
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] 

function validate(values, habits, editingId) {
  const errors = {}
  const title = values.title.trim()

  if (!title) {
    errors.title = 'Name is required'
  } else if (title.length > 40) {
    errors.title = 'Name must have at most 40 characters'
  } else if (habits.some((h) => h.id !== editingId && h.title.toLowerCase() === title.toLowerCase())) {
    errors.title = 'You already have a habit with this name'
  }

  if (!values.category) {
    errors.category = 'Choose a category'
  }

  if (values.frequency === 'custom' && values.days.length === 0) {
    errors.days = 'Choose at least one day'
  }

  const target = Number(values.target)
  if (!Number.isInteger(target) || target < 1 || target > 100) {
    errors.target = 'Enter a whole number between 1 and 100'
  }

  if (values.unit.trim().length > 20) {
    errors.unit = 'Unit must have at most 20 characters'
  }

  return errors
}

export default function HabitForm({ habit, onClose }) {
  const { habits, addHabit, updateHabit } = useHabits()
  const [values, setValues] = useState(habit ? { ...habit, target: String(habit.target) } : emptyForm)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined })) 
  }

  function toggleDay(day) {
    setValues((current) => ({
      ...current,
      days: current.days.includes(day) ? current.days.filter((d) => d !== day) : [...current.days, day],
    }))
    setErrors((current) => ({ ...current, days: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(values, habits, habit?.id)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const data = {
      title: values.title.trim(),
      category: values.category,
      frequency: values.frequency,
      days: values.frequency === 'custom' ? values.days : [],
      target: Number(values.target),
      unit: values.unit.trim(),
    }

    if (habit) {
      updateHabit({ ...habit, ...data })
      onClose('Habit updated')
    } else {
      addHabit(data)
      onClose('Habit added')
    }
  }

  return (
    <Dialog open onClose={() => onClose()} fullWidth maxWidth="sm">
      <DialogTitle>{habit ? 'Edit habit' : 'New habit'}</DialogTitle>

      <DialogContent>
        <Box component="form" id="habit-form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <TextField
              name="title"
              label="Name"
              value={values.title}
              onChange={handleChange}
              error={Boolean(errors.title)}
              helperText={errors.title || 'For example: Read, Drink water'}
              required
              autoFocus
            />

            <TextField
              select
              name="category"
              label="Category"
              value={values.category}
              onChange={handleChange}
              error={Boolean(errors.category)}
              helperText={errors.category}
              required
              slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            >
              <option value="">Choose…</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </TextField>

            <TextField
              select
              name="frequency"
              label="How often?"
              value={values.frequency}
              onChange={handleChange}
              slotProps={{ select: { native: true } }}
            >
              <option value="daily">Every day</option>
              <option value="custom">Specific days</option>
            </TextField>

            {values.frequency === 'custom' && (
              <Box>
                <Typography color={errors.days ? 'error' : 'text.secondary'}>Days</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                  {WEEK_ORDER.map((day) => (
                    <Box component="label" key={day} sx={{ display: 'flex', alignItems: 'center', mr: 1, cursor: 'pointer' }}>
                      <Checkbox checked={values.days.includes(day)} onChange={() => toggleDay(day)} />
                      {DAY_NAMES[day]}
                    </Box>
                  ))}
                </Box>
                {errors.days && (
                  <Typography variant="caption" color="error">
                    {errors.days}
                  </Typography>
                )}
              </Box>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                name="target"
                label="Daily target"
                type="number"
                value={values.target}
                onChange={handleChange}
                error={Boolean(errors.target)}
                helperText={errors.target || 'Use 1 for a simple yes / no habit'}
                required
                sx={{ flex: 1 }}
              />
              <TextField
                name="unit"
                label="Unit (optional)"
                placeholder="glasses, pages, minutes"
                value={values.unit}
                onChange={handleChange}
                error={Boolean(errors.unit)}
                helperText={errors.unit}
                sx={{ flex: 1 }}
              />
            </Stack>
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={() => onClose()}>Cancel</Button>
        <Button type="submit" form="habit-form" variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}
