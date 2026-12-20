import { useEffect, useState } from 'react'

const NAME = 'John Hero Sapio.'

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

export default function App() {
  const [count, setCount] = useState(reduceMotion ? NAME.length : 0)
  const done = count === NAME.length

  useEffect(() => {
    if (done) return
    // short pause before typing starts, then a steady, slightly human rhythm
    const delay = count === 0 ? 600 : 75 + Math.random() * 35
    const id = setTimeout(() => setCount((c) => c + 1), delay)
    return () => clearTimeout(id)
  }, [count, done])

  return (
    <main className="coming-soon">
      <h1 aria-label="John Hero Sapio">
        <span aria-hidden="true">
          {withAccentDot(NAME.slice(0, count))}
          <span className={done ? 'caret blink' : 'caret'} />
          {/* untyped letters stay invisible so the name never shifts */}
          <span className="ghost">{NAME.slice(count)}</span>
        </span>
      </h1>
      <p className={done ? 'subtitle show' : 'subtitle'}>
        Portfolio under construction. Check back soon!
      </p>
    </main>
  )
}
