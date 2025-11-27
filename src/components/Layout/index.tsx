import React from 'react'
import { Box, useTheme } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/Layout/Sidebar'
import Navbar from '@/components/Layout/Navbar'

export const AppLayout: React.FC = () => {
  const theme = useTheme()

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[100]
          }}
        >
          <Box
            sx={{
              p: 3,
              backgroundColor: theme.palette.background.paper,
              borderRadius: 2,
              minHeight: '100%'
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
