import { useEffect, useRef, useState } from 'react'
import './Section.css'

// shared wrapper so every section (About, Skills, Projects…) looks the same;
// it fades up the first time it scrolls into view
export default function Section({ id, label, title, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => !('IntersectionObserver' in window)
  )

  useEffect(() => {
    if (visible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <section
      ref={ref}
      id={id}
      className={visible ? 'section is-visible' : 'section'}
      aria-labelledby={`${id}-title`}
    >
      <div className="container">
        <header className="section-head">
          <p className="section-label">{label}</p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}
