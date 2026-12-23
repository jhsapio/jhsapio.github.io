import { useEffect, useState } from 'react'
import { ArrowUpIcon } from './Icons.jsx'
import './BackToTop.css'

// round button in the corner that shows up once you have scrolled a bit
export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#top"
      className={show ? 'back-to-top show' : 'back-to-top'}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <ArrowUpIcon />
    </a>
  )
}
