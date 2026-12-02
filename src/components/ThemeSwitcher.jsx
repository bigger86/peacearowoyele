import { useTheme } from '../hooks/useTheme'
import './ThemeSwitcher.css'

const LABELS = { light: 'Light', dark: 'Dark', oxblood: 'Oxblood' }

function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme()

  return (
    <div className="theme-switcher" role="group" aria-label="Colour theme">
      {themes.map((t, i) => (
        <span key={t} className="theme-switcher-item">
          <button
            type="button"
            className={`theme-switcher-btn ${theme === t ? 'is-active' : ''}`}
            aria-pressed={theme === t}
            onClick={() => setTheme(t)}
          >
            {LABELS[t]}
          </button>
          {i < themes.length - 1 && <span className="theme-switcher-sep">/</span>}
        </span>
      ))}
    </div>
  )
}

export default ThemeSwitcher
