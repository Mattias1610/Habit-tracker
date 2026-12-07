import { LocalFireDepartment } from '@mui/icons-material'
import { Chip } from '@mui/material'

export default function StreakChip({ streak }) {
  return (
    <Chip
      icon={<LocalFireDepartment />}
      label={`${streak} day${streak === 1 ? '' : 's'}`}
      color={streak > 0 ? 'secondary' : 'default'}
      variant={streak > 0 ? 'filled' : 'outlined'}
      size="small"
      title="Current streak"
    />
  )
}
