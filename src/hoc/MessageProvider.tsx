import React, { createContext, useState, useCallback, ReactNode, useEffect } from 'react'
import { Snackbar, Alert, AlertColor } from '@mui/material'
import { setGlobalMessageError } from '@/libs/axiosInstance'

interface MessageContextType {
  success: (content: string) => void
  error: (content: string) => void
  warning: (content: string) => void
  info: (content: string) => void
}

export const MessageContext = createContext<MessageContextType | null>(null)

interface SnackbarState {
  open: boolean
  message: string
  severity: AlertColor
}

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'info'
  })

  const showMessage = useCallback((message: string, severity: AlertColor) => {
    setSnackbar({ open: true, message, severity })
  }, [])

  const success = useCallback((content: string) => showMessage(content, 'success'), [showMessage])
  const error = useCallback((content: string) => showMessage(content, 'error'), [showMessage])
  const warning = useCallback((content: string) => showMessage(content, 'warning'), [showMessage])
  const info = useCallback((content: string) => showMessage(content, 'info'), [showMessage])

  // Set up global error handler for axios
  useEffect(() => {
    setGlobalMessageError(error)
  }, [error])

  const handleClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }))
  }

  const messageApi: MessageContextType = { success, error, warning, info }

  return (
    <MessageContext.Provider value={messageApi}>
      {children}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </MessageContext.Provider>
  )
}
