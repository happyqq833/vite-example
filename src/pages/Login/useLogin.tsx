import { MENU_URL } from '@/constants/menuUrl'
import { TRANSLATION } from '@/constants/translates'
import { useGlobalMessage } from '@/hooks/useGlobalMessage'
import { login } from '@/services/auth/login'
import { LoginFormValues } from '@/services/auth/login/type'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { useState } from 'react'

export function useLogin() {
  const { t } = useTranslation(TRANSLATION.AUTH)
  const navigate = useNavigate()
  const { toastSuccess } = useGlobalMessage()
  const { handleSubmit, control } = useForm<LoginFormValues>()
  const [loading, setLoading] = useState(false)

  const handleLogin = async (data: LoginFormValues) => {
    try {
      setLoading(true)
      const result = await login(data)
      localStorage.setItem('userInfo', JSON.stringify(result.data.userInfo))
      toastSuccess(result.message ?? t('login.success'))
      navigate(MENU_URL.HOME)
    } catch (error) {
      // Error handled by axios interceptor
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = handleSubmit((data: LoginFormValues) => {
    handleLogin(data)
  })

  return [
    { control, MENU_URL, loading },
    { onSubmit }
  ] as const
}
