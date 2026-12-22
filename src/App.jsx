import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import { profile } from './data.js'

const NAME = profile.name + '.'

// skip the animation for people who turned on "reduce motion"
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

// the final "." is drawn in the accent color
function withAccentDot(text) {
  if (!text.endsWith('.')) return text
  return (
    <>
      {text.slice(0, -1)}
      <span className="accent">.</span>
    </>
  )
}

const HOLD_MS = 5000 // how long the full name stays before it is erased

export default function App() {
  const [count, setCount] = useState(reduceMotion ? NAME.length : 0)
  const [deleting, setDeleting] = useState(false)
  const done = count === NAME.length

  useEffect(() => {
    if (reduceMotion) return
    let id
    if (!deleting && !done) {
      // short pause before typing starts, then a steady, slightly human rhythm
      const delay = count === 0 ? 600 : 75 + Math.random() * 35
      id = setTimeout(() => setCount((c) => c + 1), delay)
    } else if (!deleting && done) {
      id = setTimeout(() => setDeleting(true), HOLD_MS)
    } else if (count > 0) {
      // erase faster than typing, like holding backspace
      id = setTimeout(() => setCount((c) => c - 1), 40)
    } else {
      id = setTimeout(() => setDeleting(false), 300)
    }
    return () => clearTimeout(id)
  }, [count, deleting, done])

  return (
    <>
      <Navbar />
      <main className="coming-soon" id="top">
        <h1 aria-label={profile.name}>
          <span aria-hidden="true">
            {withAccentDot(NAME.slice(0, count))}
            <span className={done && !deleting ? 'caret blink' : 'caret'} />
            {/* untyped letters stay invisible so the name never shifts */}
            <span className="ghost">{NAME.slice(count)}</span>
          </span>
        </h1>
        {/* fades in once the name is typed, fades out when it is erased */}
        <p className={done && !deleting ? 'subtitle show' : 'subtitle'}>
          Portfolio under construction. Check back soon!
        </p>
      </main>
    </>
  )
}
