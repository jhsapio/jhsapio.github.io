import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import photo from '../assets/profile.jpg'
import {
  ChevronDownIcon,
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon
} from './Icons.jsx'
import './Hero.css'

const NAME = profile.name + '.'
const HOLD_MS = 5000 // how long the full name stays before it is erased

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

// social icons under the buttons; a link left '' in data.js is skipped
const socials = [
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'email', label: 'Email', Icon: MailIcon }
]

// types the name, waits, erases it, and starts again
function TypingName() {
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
    <h1 className="hero-name" aria-label={profile.name}>
      <span aria-hidden="true">
        {withAccentDot(NAME.slice(0, count))}
        <span className={done && !deleting ? 'caret blink' : 'caret'} />
        {/* untyped letters stay invisible so the name never shifts */}
        <span className="ghost">{NAME.slice(count)}</span>
      </span>
    </h1>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="badge reveal" style={{ '--d': '0ms' }}>
            <span className="badge-dot" />
            {profile.openTo}
          </span>
          <TypingName />
          <p className="hero-degree reveal" style={{ '--d': '150ms' }}>
            {profile.degree} · {profile.school}
          </p>
          {profile.location && (
            <p className="hero-location reveal" style={{ '--d': '200ms' }}>
              <PinIcon />
              {profile.location}
            </p>
          )}
          <p className="hero-tagline reveal" style={{ '--d': '250ms' }}>
            {profile.tagline}
          </p>
          <div className="hero-buttons reveal" style={{ '--d': '350ms' }}>
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href="#contact" className="btn">
              Contact me
            </a>
          </div>
          <div className="hero-socials reveal" style={{ '--d': '450ms' }}>
            {socials
              .filter((s) => profile.links[s.key])
              .map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={profile.links[key]}
                  className="icon-btn"
                  // web links open in a new tab; mailto: opens the email app
                  {...(profile.links[key].startsWith('http') && {
                    target: '_blank',
                    rel: 'noreferrer'
                  })}
                  aria-label={label}
                  title={label}
                >
                  <Icon />
                </a>
              ))}
          </div>
        </div>
        <div className="hero-photo reveal" style={{ '--d': '200ms' }}>
          <img
            src={photo}
            alt={`Photo of ${profile.name}`}
            width="600"
            height="600"
            fetchPriority="high"
          />
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down to About">
        <ChevronDownIcon />
      </a>
    </section>
  )
}
