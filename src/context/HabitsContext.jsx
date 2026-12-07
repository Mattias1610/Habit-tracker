import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import { STORAGE_KEY } from '../utils/constants'
import { getToday } from '../utils/dates'
import { createSampleData } from '../utils/sampleData'

const HabitsContext = createContext()

const emptyData = { habits: [], checkins: {} }


function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return { data: emptyData, error: false }

    const data = JSON.parse(saved)
    if (!Array.isArray(data.habits) || typeof data.checkins !== 'object') {
      throw new Error('Saved data has the wrong format')
    }
    return { data, error: false }
  } catch (error) {
    console.error('Could not load habits:', error)
    return { data: emptyData, error: true }
  }
}

function habitsReducer(state, action) {
  switch (action.type) {
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.habit] }

    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map((habit) => (habit.id === action.habit.id ? action.habit : habit)),
      }

    case 'SET_STATUS':
      return {
        ...state,
        habits: state.habits.map((habit) =>
          habit.id === action.id ? { ...habit, status: action.status } : habit,
        ),
      }

    case 'DELETE_HABIT': {
      const checkins = { ...state.checkins }
      delete checkins[action.id]
      return { habits: state.habits.filter((habit) => habit.id !== action.id), checkins }
    }

    case 'SET_CHECKIN': {
      const habitCheckins = { ...state.checkins[action.habitId] }
      if (action.value > 0) {
        habitCheckins[action.date] = action.value
      } else {
        delete habitCheckins[action.date]
      }
      return { ...state, checkins: { ...state.checkins, [action.habitId]: habitCheckins } }
    }

    case 'REPLACE_ALL':
      return action.data

    default:
      return state
  }
}

export function HabitsProvider({ children }) {
  const [initial] = useState(loadData)
  const [state, dispatch] = useReducer(habitsReducer, initial.data)
  const [loadError, setLoadError] = useState(initial.error)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      console.error('Could not save habits:', error)
    }
  }, [state])

  const value = {
    habits: state.habits,
    checkins: state.checkins,
    loadError,
    dismissLoadError: () => setLoadError(false),

    addHabit: (data) => {
      const habit = { ...data, id: String(Date.now()), status: 'active', createdAt: getToday() }
      dispatch({ type: 'ADD_HABIT', habit })
    },
    updateHabit: (habit) => dispatch({ type: 'UPDATE_HABIT', habit }),
    setStatus: (id, status) => dispatch({ type: 'SET_STATUS', id, status }),
    deleteHabit: (id) => dispatch({ type: 'DELETE_HABIT', id }),
    setCheckin: (habitId, date, value) => dispatch({ type: 'SET_CHECKIN', habitId, date, value }),
    loadSampleData: () => dispatch({ type: 'REPLACE_ALL', data: createSampleData(getToday()) }),
  }

  return <HabitsContext value={value}>{children}</HabitsContext>
}

export function useHabits() {
  const context = useContext(HabitsContext)
  if (!context) {
    throw new Error('useHabits must be used inside HabitsProvider')
  }
  return context
}
