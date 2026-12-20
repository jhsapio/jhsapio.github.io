import { useEffect, useState } from 'react'

const NAME = 'John Hero Sapio.'
const LINE = 'Portfolio under construction. Check back soon!'
const TOTAL = NAME.length + LINE.length

const HOLD_MS = 5000 // how long the full text stays before it is erased

// skip the animation for people who turned on "reduce motion"
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

// the final "." of the name is drawn in the accent color
function withAccentDot(text) {
  if (!text.endsWith('.')) return text
  return (
    <>
      {text.slice(0, -1)}
      <span className="accent">.</span>
    </>
  )
}

// how long to wait before the next letter is typed or erased
function nextDelay(count, deleting) {
  if (deleting) return count > NAME.length ? 18 : 40 // like holding backspace
  if (count === 0) return 600 // pause before the name
  if (count === NAME.length) return 450 // pause before the second line
  // a steady, slightly human rhythm; the second line types faster
  return count < NAME.length ? 75 + Math.random() * 35 : 30 + Math.random() * 20
}

export default function App() {
  const [count, setCount] = useState(reduceMotion ? TOTAL : 0)
  const [deleting, setDeleting] = useState(false)
  const done = count === TOTAL

  useEffect(() => {
    if (reduceMotion) return
    let id
    if (!deleting && done) {
      id = setTimeout(() => setDeleting(true), HOLD_MS)
    } else if (deleting && count === 0) {
      id = setTimeout(() => setDeleting(false), 300)
    } else {
      const step = deleting ? -1 : 1
      id = setTimeout(() => setCount((c) => c + step), nextDelay(count, deleting))
    }
    return () => clearTimeout(id)
  }, [count, deleting, done])

  const nameCount = Math.min(count, NAME.length)
  const lineCount = Math.max(0, count - NAME.length)
  const onLine = count > NAME.length // the cursor moves to the second line
  const caret = <span className={done && !deleting ? 'caret blink' : 'caret'} />

  return (
    <main className="coming-soon">
      <h1 aria-label="John Hero Sapio">
        <span aria-hidden="true">
          {withAccentDot(NAME.slice(0, nameCount))}
          {!onLine && caret}
          {/* untyped letters stay invisible so the text never shifts */}
          <span className="ghost">{NAME.slice(nameCount)}</span>
        </span>
      </h1>
      <p>
        <span className="sr-only">{LINE}</span>
        <span aria-hidden="true">
          {LINE.slice(0, lineCount)}
          {onLine && caret}
          <span className="ghost">{LINE.slice(lineCount)}</span>
        </span>
      </p>
    </main>
  )
}
