import { createTheme, ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material'
import { createContext, ReactNode, useContext, useState, Dispatch, SetStateAction, useMemo } from 'react'

interface ThemeContextProps {
  isDark: boolean
  setIsDark: Dispatch<SetStateAction<boolean>>
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

export function useThemeMode() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeMode must be used inside ThemeProvider')
  }
  return context
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(false)

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: isDark ? 'dark' : 'light',
          primary: {
            main: '#1976d2'
          },
          secondary: {
            main: '#dc004e'
          }
        }
      }),
    [isDark]
  )

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  )
}
