import { useState } from 'react'
import { Moon, Sun } from './icons'

const STORAGE_KEY = 'portfolio-theme'

export default function ThemeToggle() {
  const [light, setLight] = useState(() =>
    document.documentElement.classList.contains('theme-light'),
  )

  const toggleTheme = () => {
    const next = !light
    document.documentElement.classList.toggle('theme-light', next)
    setLight(next)

    try {
      localStorage.setItem(STORAGE_KEY, next ? 'light' : 'dark')
    } catch {
      // Storage may be unavailable (private browsing); the theme still applies.
    }

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#f5f8fc' : '#060b16')
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={light}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Switch to dark theme' : 'Switch to light theme'}
      className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-mist-300 transition-colors hover:bg-white/10 hover:text-teal-300"
    >
      {light ? <Sun /> : <Moon />}
    </button>
  )
}
