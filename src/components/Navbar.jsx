import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'
import { profile } from '../data.js'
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

  // mobile menu: closes on a link tap, on Escape, or when the screen gets wide
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 721px)')
    const onWide = (e) => e.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" onClick={close}>
          {profile.name}
          <span className="accent">.</span>
        </a>
        <nav
          id="nav-links"
          className={open ? 'nav-links open' : 'nav-links'}
          aria-label="Main"
        >
          {sections.map((s) => (
            <a key={s} href={`#${s}`} onClick={close}>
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
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
