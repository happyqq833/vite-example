import { Switch, FormControlLabel } from '@mui/material'
import { useThemeMode } from '@/hoc/ThemeProvider'

export function ThemeSwitcher() {
  const { isDark, setIsDark } = useThemeMode()

  return (
    <FormControlLabel
      control={<Switch checked={isDark} onChange={(e) => setIsDark(e.target.checked)} />}
      label={isDark ? 'Dark' : 'Light'}
    />
  )
}
