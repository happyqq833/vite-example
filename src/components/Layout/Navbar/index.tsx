import { AppBar, Toolbar, Avatar, Box, Tooltip, IconButton } from '@mui/material'
import { Logout } from '@mui/icons-material'
import { MENU_URL } from '@/constants/menuUrl'
import { logout } from '@/services/auth/logout'
import { useGlobalMessage } from '@/hooks/useGlobalMessage'
import { useNavigate } from 'react-router-dom'
import { UserInfo } from '@/services/auth/login/type'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ThemeSwitcher } from '@/components/ThemeSwitcher'
import { useState } from 'react'

const Navbar = () => {
  const { toastSuccess } = useGlobalMessage()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const user: UserInfo = JSON.parse(localStorage.getItem('userInfo')!)

  const handleLogout = async () => {
    try {
      setLoading(true)
      const data = await logout()
      localStorage.removeItem('userInfo')
      toastSuccess(data.message)
      navigate(MENU_URL.LOGIN)
    } catch (error) {
      // Error handled by axios interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppBar
      position="static"
      color="default"
      elevation={1}
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar sx={{ bgcolor: '#f56a00', fontWeight: 'bold' }}>
            {user?.email.slice(0, 1).toUpperCase()}
          </Avatar>
          <h1 style={{ margin: 0 }}>{user?.email}</h1>
        </Box>
        <Box display="flex" alignItems="center" gap={2}>
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Tooltip title="Logout">
            <IconButton onClick={handleLogout} disabled={loading}>
              <Logout />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
