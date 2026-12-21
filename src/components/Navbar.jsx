import { useEffect, useState } from 'react'
import { MoonIcon, SunIcon } from './Icons.jsx'
import './Navbar.css'

const sections = ['about', 'skills', 'projects', 'education', 'contact']

let switchTimer

// fade every color for a moment instead of flipping instantly
function smoothThemeSwitch() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const root = document.documentElement
  root.classList.add('theme-switching')
  clearTimeout(switchTimer)
  switchTimer = setTimeout(() => root.classList.remove('theme-switching'), 450)
}

export default function Navbar() {
  // index.html already applied the saved theme before the page painted
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          John Hero Sapio<span className="accent">.</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          {sections.map((s) => (
            <a key={s} href={`#${s}`}>
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            onClick={() => {
              smoothThemeSwitch()
              setTheme(isDark ? 'light' : 'dark')
            }}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
