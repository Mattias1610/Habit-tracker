import { CssBaseline } from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import { HabitsProvider } from './context/HabitsContext'
import HabitDetailsPage from './pages/HabitDetailsPage'
import HabitsPage from './pages/HabitsPage'
import TodayPage from './pages/TodayPage'
import WeekPage from './pages/WeekPage'
import theme from './theme'


export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HabitsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<TodayPage />} />
              <Route path="week" element={<WeekPage />} />
              <Route path="habits" element={<HabitsPage />} />
              <Route path="habits/:id" element={<HabitDetailsPage />} />
              <Route path="*" element={<TodayPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HabitsProvider>
    </ThemeProvider>
  )
}
