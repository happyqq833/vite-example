import { CoreInput } from '@/components/CoreInput'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { TRANSLATION } from '@/constants/translates'
import { useLogin } from '@/pages/Login/useLogin'
import { Lock, Email } from '@mui/icons-material'
import { Button, Box } from '@mui/material'
import { useTranslation } from 'react-i18next'

export function LoginPage() {
  const { t } = useTranslation(TRANSLATION.COMMON)
  const [values, handles] = useLogin()
  const { control, loading } = values
  const { onSubmit } = handles

  return (
    <main
      className='flex items-center justify-center h-screen px-4 overflow-auto bg-cover bg-center'
      style={{ backgroundImage: "url('/images/bgLogin.jpg')" }}
    >
      <div className='flex flex-col w-full max-w-md bg-white opacity-80 p-6 rounded-xl shadow-md'>
        <div className='flex justify-end'>
          <LanguageSwitcher />
        </div>
        <Box component="form" onSubmit={onSubmit} sx={{ mt: 2 }}>
          <CoreInput
            control={control}
            name='email'
            label={t('auth:login.email')}
            required
            size='medium'
            rules={{
              required: t('validation.required'),
              pattern: { value: /^\S+@\S+$/, message: t('validation.email') }
            }}
            prefix={<Email />}
          />
          <CoreInput
            control={control}
            name='password'
            label={t('auth:login.password')}
            password
            size='medium'
            required
            rules={{ required: t('validation.required') }}
            prefix={<Lock />}
          />
          <Button type='submit' variant='contained' fullWidth sx={{ mt: 2 }} disabled={loading}>
            {t('btn.login')}
          </Button>
        </Box>
      </div>
    </main>
  )
}
