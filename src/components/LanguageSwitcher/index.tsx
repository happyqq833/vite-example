import { Select, MenuItem, FormControl } from '@mui/material'
import { useTranslation } from 'react-i18next'

const languages = [
  { value: 'en', label: 'English' },
  { value: 'vi', label: 'Tiếng Việt' }
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const handleChange = (value: string) => {
    i18n.changeLanguage(value)
  }

  return (
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <Select value={i18n.language} onChange={(e) => handleChange(e.target.value)} displayEmpty>
        {languages.map((lang) => (
          <MenuItem key={lang.value} value={lang.value}>
            {lang.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
