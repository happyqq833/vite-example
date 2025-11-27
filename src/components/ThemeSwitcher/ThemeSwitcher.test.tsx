import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ThemeSwitcher } from '@/components/ThemeSwitcher'
import ThemeProvider from '@/hoc/ThemeProvider'

describe('ThemeSwitcher', () => {
    it('renders theme switcher with default light mode', () => {
        render(
            <ThemeProvider>
                <ThemeSwitcher />
            </ThemeProvider>
        )

        expect(screen.getByText('Light')).toBeInTheDocument()
    })

    it('displays correct label based on theme', () => {
        render(
            <ThemeProvider>
                <ThemeSwitcher />
            </ThemeProvider>
        )

        const switchElement = screen.getByRole('checkbox')
        expect(switchElement).not.toBeChecked()
    })
})
