import { Controller, Control, FieldValues, Path, RegisterOptions } from 'react-hook-form'
import { TextField, InputAdornment, FormControl } from '@mui/material'

interface CoreInputProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label?: string
  placeholder?: string
  type?: string
  disabled?: boolean
  prefix?: React.ReactNode
  size?: 'small' | 'medium'
  variant?: 'filled' | 'outlined' | 'standard'
  password?: boolean
  rules?: RegisterOptions<T, Path<T>>
  required?: boolean
}

export function CoreInput<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = 'text',
  disabled = false,
  prefix,
  size = 'medium',
  variant = 'outlined',
  password = false,
  rules,
  required = false
}: CoreInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <FormControl fullWidth margin="normal">
          <TextField
            {...field}
            label={label}
            placeholder={placeholder}
            type={password ? 'password' : type}
            disabled={disabled}
            size={size}
            variant={variant}
            required={required}
            error={!!error}
            helperText={error?.message}
            InputProps={{
              startAdornment: prefix ? <InputAdornment position="start">{prefix}</InputAdornment> : undefined
            }}
          />
        </FormControl>
      )}
    />
  )
}
