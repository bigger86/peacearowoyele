import { useTheme } from '../hooks/useTheme'
import './ThemeSwitcher.css'

const LABELS = { light: 'Light', dark: 'Dark', oxblood: 'Oxblood' }
const SHORT_LABELS = { light: 'L', dark: 'D', oxblood: 'O' }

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
            aria-label={LABELS[t]}
          >
            <span className="theme-switcher-btn-full" aria-hidden="true">{LABELS[t]}</span>
            <span className="theme-switcher-btn-short" aria-hidden="true">{SHORT_LABELS[t]}</span>
          </button>
          {i < themes.length - 1 && <span className="theme-switcher-sep">/</span>}
        </span>
      ))}
    </div>
  )
}

export default ThemeSwitcher
