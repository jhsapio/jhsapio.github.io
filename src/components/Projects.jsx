import { useEffect, useRef, useState } from 'react'
import Section from './Section.jsx'
import { profile, projects } from '../data.js'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons.jsx'
import './Projects.css'

const iconUrl = (id) => `https://skillicons.dev/icons?i=${id}`

// where a card sits relative to the active one: -1 left, 0 center, 1 right
function offsetOf(i, active, n) {
  let offset = i - active
  if (offset > n / 2) offset -= n
  if (offset < -n / 2) offset += n
  return offset
}

function Carousel({ active, onSelect, onOpen }) {
  const n = projects.length
  const go = (step) => onSelect((active + step + n) % n)

  // swipe left or right on a phone; a short drag still counts as a tap
  const startX = useRef(null)
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (startX.current === null) return
    const dx = e.changedTouches[0].clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }

  // left and right arrow keys work while focus is inside the carousel
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <div
      className="carousel-wrap"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        className="carousel-arrow prev"
        aria-label="Previous project"
        onClick={() => go(-1)}
      >
        <ArrowLeftIcon />
      </button>
      <button
        type="button"
        className="carousel-arrow next"
        aria-label="Next project"
        onClick={() => go(1)}
      >
        <ArrowRightIcon />
      </button>
      <div className="carousel">
        {projects.map((p, i) => {
          const offset = offsetOf(i, active, n)
          const center = offset === 0
          const hidden = Math.abs(offset) > 1
          return (
            <button
              key={p.name}
              type="button"
              className={center ? 'pcard center' : 'pcard'}
              style={{
                transform: `translateX(${offset * 72}%) scale(${center ? 1 : 0.82})`,
                opacity: hidden ? 0 : center ? 1 : 0.4,
                zIndex: center ? 2 : 1
              }}
              tabIndex={hidden ? -1 : 0}
              aria-hidden={hidden}
              aria-label={center ? `${p.name}: see details` : `Show ${p.name}`}
              // the center card opens the details; a side card slides to the middle
              onClick={() => (center ? onOpen() : onSelect(i))}
            >
              <img
                src={p.image}
                alt=""
                width="1200"
                height="591"
                loading="lazy"
              />
              <span className="pcard-body">
                <span className="pcard-name">{p.name}</span>
                <span className="pcard-sub">{p.subtitle}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="carousel-dots" role="group" aria-label="Choose a project">
        {projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className={i === active ? 'dot active' : 'dot'}
            aria-label={p.name}
            aria-current={i === active}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </div>
  )
}

function ProjectDetails({ project, onLeave }) {
  return (
    <article className="project-details">
      <ul className="project-badges">
        {project.badges.map((b) => (
          <li key={b}>{b}</li>
        ))}
        {!project.links.code && <li className="muted">Private repo</li>}
      </ul>
      <h3 className="project-name">{project.name}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-desc">{project.description}</p>
      {project.stats.length > 0 && (
        <dl className="project-stats">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="project-lists">
        <div>
          <h4>Features</h4>
          <ul className="project-list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        {project.myPart.length > 0 && (
          <div>
            <h4>My part</h4>
            <ul className="project-list mine">
              {project.myPart.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <ul className="project-tech" aria-label="Built with">
        {project.tech.map((t) => (
          <li key={t.name}>
            {t.icon && (
              <img
                src={iconUrl(t.icon)}
                alt=""
                width="16"
                height="16"
                loading="lazy"
              />
            )}
            {t.name}
          </li>
        ))}
      </ul>
      {(project.links.live || project.links.code) && (
        <div className="project-actions">
          {project.links.live && (
            <a
              href={project.links.live}
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Visit live site
            </a>
          )}
          {project.links.code && (
            <a
              href={project.links.code}
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              View code
            </a>
          )}
        </div>
      )}
      {/* private projects with no public links: offer a walkthrough */}
      {!project.links.live && !project.links.code && (
        <div className="project-actions">
          <a href="#contact" className="btn btn-primary" onClick={onLeave}>
            Ask for a demo
          </a>
          <p className="project-note">
            The live system holds real student records, so it isn't public.
            I'm happy to walk you through it.
          </p>
        </div>
      )}
    </article>
  )
}

// popup with everything about one project; uses <dialog>, so Escape and
// focus handling come from the browser
function ProjectModal({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!project) return
    dialog.showModal()
    document.body.style.overflow = 'hidden' // keep the page still behind it
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      className="project-modal"
      onClose={onClose}
      // a click on the dark backdrop (outside the panel) closes it
      onClick={(e) => e.target === ref.current && close()}
      aria-label={project ? `${project.name} details` : undefined}
    >
      {project && (
        <div className="modal-panel">
          <button
            type="button"
            className="icon-btn modal-close"
            aria-label="Close"
            onClick={close}
          >
            <CloseIcon />
          </button>
          <img
            className="modal-shot"
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            width="1200"
            height="591"
          />
          <ProjectDetails project={project} onLeave={close} />
        </div>
      )}
    </dialog>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <Carousel
        active={active}
        onSelect={setActive}
        onOpen={() => setOpen(true)}
      />
      <p className="carousel-hint">Click the middle card to see the details</p>
      <ProjectModal
        project={open ? projects[active] : null}
        onClose={() => setOpen(false)}
      />
      <div className="project-more">
        <p>
          <strong>More projects on the way.</strong> Smaller builds and
          experiments live on my GitHub in the meantime.
        </p>
        <a
          href={`${profile.links.github}?tab=repositories`}
          className="btn"
          target="_blank"
          rel="noreferrer"
        >
          Browse my repos
        </a>
      </div>
    </Section>
  )
}
