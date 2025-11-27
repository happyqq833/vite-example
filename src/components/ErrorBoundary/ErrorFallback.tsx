import { ErrorInfo } from 'react'
import { Box, Typography, Button, Container, Paper } from '@mui/material'
import { ErrorOutline, Refresh } from '@mui/icons-material'

interface ErrorFallbackProps {
    error?: Error
    errorInfo?: ErrorInfo
    resetError?: () => void
}

export function ErrorFallback({ error, errorInfo, resetError }: ErrorFallbackProps) {
    const isDevelopment = import.meta.env.DEV

    return (
        <Container maxWidth="md">
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh',
                    textAlign: 'center',
                    gap: 3
                }}
            >
                <ErrorOutline sx={{ fontSize: 100, color: 'error.main' }} />

                <Typography variant="h3" fontWeight="bold" color="error">
                    Oops! Something went wrong
                </Typography>

                <Typography variant="h6" color="text.secondary">
                    We're sorry, but something unexpected happened. Please try refreshing the page.
                </Typography>

                {isDevelopment && error && (
                    <Paper
                        elevation={3}
                        sx={{
                            p: 3,
                            mt: 2,
                            width: '100%',
                            maxHeight: 400,
                            overflow: 'auto',
                            bgcolor: 'grey.100',
                            fontFamily: 'monospace'
                        }}
                    >
                        <Typography variant="subtitle2" color="error" gutterBottom>
                            Error Details (Development Only):
                        </Typography>
                        <Typography variant="body2" component="pre" sx={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                            {error.toString()}
                        </Typography>
                        {errorInfo && (
                            <Typography variant="body2" component="pre" sx={{ whiteSpace: 'pre-wrap', textAlign: 'left', mt: 2 }}>
                                {errorInfo.componentStack}
                            </Typography>
                        )}
                    </Paper>
                )}

                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={() => window.location.reload()}
                        size="large"
                    >
                        Refresh Page
                    </Button>

                    {resetError && (
                        <Button variant="outlined" onClick={resetError} size="large">
                            Try Again
                        </Button>
                    )}
                </Box>
            </Box>
        </Container>
    )
}
