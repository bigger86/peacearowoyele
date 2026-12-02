import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'
const THEMES = ['light', 'dark', 'oxblood']

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return THEMES.includes(stored) ? stored : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme, themes: THEMES }
}
