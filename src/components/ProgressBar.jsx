import { Box } from '@mui/material'

export default function ProgressBar({ value, label, height = 10 }) {
  return (
    <Box
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      sx={{ height, borderRadius: height / 2, bgcolor: 'grey.200', overflow: 'hidden' }}
    >
      <Box sx={{ width: `${value}%`, height: '100%', bgcolor: 'primary.main' }} />
    </Box>
  )
}
