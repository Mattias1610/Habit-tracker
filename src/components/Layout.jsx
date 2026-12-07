import { CalendarViewWeek, Checklist, Menu, Today } from '@mui/icons-material'
import {
  Alert,
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { useHabits } from '../context/HabitsContext'

const links = [
  { to: '/', label: 'Today', icon: <Today /> },
  { to: '/week', label: 'Week', icon: <CalendarViewWeek /> },
  { to: '/habits', label: 'Habits', icon: <Checklist /> },
]

export default function Layout() {
  const { loadError, dismissLoadError } = useHabits()

  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { sm: 'none' } }}
          >
            <Menu />
          </IconButton>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Habit Tracker
          </Typography>

          <Box component="nav" sx={{ display: { xs: 'none', sm: 'flex' }, gap: 0.5 }}>
            {links.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                end={link.to === '/'}
                color="inherit"
                startIcon={link.icon}
                sx={{ '&.active': { bgcolor: 'rgba(0, 0, 0, 0.2)' } }}
              >
                {link.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <List component="nav" sx={{ width: 240 }}>
          {links.map((link) => (
            <ListItemButton
              key={link.to}
              component={NavLink}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              sx={{ '&.active': { bgcolor: 'action.selected' } }}
            >
              <ListItemIcon>{link.icon}</ListItemIcon>
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Container component="main" maxWidth="md" sx={{ py: 4 }}>
        {loadError && (
          <Alert severity="warning" onClose={dismissLoadError} sx={{ mb: 3 }}>
            Your saved data could not be read, so the app started with no habits.
          </Alert>
        )}
        <Outlet />
      </Container>
    </>
  )
}
