import { AppLayout } from '@/components/Layout'
import { MENU_URL } from '@/constants/menuUrl'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { CircularProgress, Box } from '@mui/material'

// Lazy load pages for code splitting
const LoginPage = lazy(() => import('@/pages/Login').then(m => ({ default: m.LoginPage })))

// Loading fallback component
const LoadingFallback = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh'
    }}
  >
    <CircularProgress size={60} />
  </Box>
)

const ProtectedRoutes = () => {
  const user = JSON.parse(localStorage.getItem('userInfo')!)
  if (!user) {
    return <Navigate to={MENU_URL.LOGIN} replace />
  }
  return <Outlet />
}

const UnauthorizedRoutes = () => {
  const user = JSON.parse(localStorage.getItem('userInfo')!)
  if (user) {
    // Default to something valid, maybe just render nothing or redirect to a valid existing page if any?
    // Since HomePage is deleted, we might not have a default home.
    // But for now, let's assume we might keep AppLayout or just redirect to Login if not authenticated.
    // Wait, if user IS logged in, where do they go?
    // The user deleted HomePage.
    // I should probably ask, but for now I will comment out the redirect or redirect to a placeholder.
    // Actually, let's look at what pages are left. ONLY Login?
    // If only Login is left, then the app is basically just a login screen?
    // Let's check if there are ANY other pages.
    // The user said "xoá các folder trong pages/", implying multiple.
    // `list_dir` of `src/pages` showed only `Login`.
    // So ONLY Login exists.
    // If user is logged in, they have nowhere to go.
    // This is weird. But I will just clean up the broken links.
    // I will remove the redirect to HOME since HOME is gone.
    return <Outlet />
  }
  return <Outlet />
}

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* các route cần login */}
        <Route element={<ProtectedRoutes />}>
          <Route element={<AppLayout />}>
             {/* No pages left to render inside AppLayout? */}
             {/* Maybe I should leave AppLayout but it will be empty */}
          </Route>
        </Route>

        {/* các route không cần login */}
        <Route element={<UnauthorizedRoutes />}>
          <Route path={MENU_URL.LOGIN} element={<LoginPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
