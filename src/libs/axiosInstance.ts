import { MENU_URL } from '@/constants/menuUrl'
import { logout } from '@/services/auth/logout'
import { refreshTokenAPI } from '@/services/auth/refresh'
import axios from 'axios'

// Global message function will be set from MessageProvider
let globalMessageError: ((content: string) => void) | null = null

export const setGlobalMessageError = (fn: (content: string) => void) => {
  globalMessageError = fn
}

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
})

axiosInstance.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error)
)

const handleUnauthorizedLogout = async () => {
  await logout()
  localStorage.removeItem('userInfo')
  location.href = MENU_URL.LOGIN
}

let refreshTokenPromise: any = null

axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const { response } = error
    const originalRequest = error.config

    if (response?.status === 401) {
      await handleUnauthorizedLogout()
      return Promise.reject(error)
    }

    if (response?.status === 410 && originalRequest) {
      if (!refreshTokenPromise) {
        refreshTokenPromise = (async () => {
          try {
            await refreshTokenAPI()
          } catch (refreshError) {
            await handleUnauthorizedLogout()
            return Promise.reject(refreshError)
          } finally {
            refreshTokenPromise = null
          }
        })()
      }

      try {
        await refreshTokenPromise
        return axiosInstance(originalRequest)
      } catch (retryError) {
        return Promise.reject(retryError)
      }
    }

    if (response?.status !== 410) {
      if (globalMessageError) {
        globalMessageError(response?.data?.message || error.message)
      }
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
