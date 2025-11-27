import React from 'react'
import ReactDOM from 'react-dom/client'
import '@/index.css'
import '@/i18n'
import { MessageProvider } from '@/hoc/MessageProvider'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App'
import ThemeProvider from '@/hoc/ThemeProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <MessageProvider>
        <BrowserRouter basename='/'>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </BrowserRouter>
      </MessageProvider>
    </ErrorBoundary>
  </React.StrictMode>
)
