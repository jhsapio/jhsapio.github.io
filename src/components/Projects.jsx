import { useState } from 'react'
import Section from './Section.jsx'
import { profile, projects } from '../data.js'
import { ArrowLeftIcon, ArrowRightIcon } from './Icons.jsx'
import './Projects.css'

const iconUrl = (id) => `https://skillicons.dev/icons?i=${id}`

// where a card sits relative to the active one: -1 left, 0 center, 1 right
function offsetOf(i, active, n) {
  let offset = i - active
  if (offset > n / 2) offset -= n
  if (offset < -n / 2) offset += n
  return offset
}

function Carousel({ active, onSelect }) {
  const n = projects.length
  const go = (step) => onSelect((active + step + n) % n)
  return (
    <div className="carousel-wrap">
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
              aria-label={center ? p.name : `Show ${p.name}`}
              onClick={() => onSelect(i)}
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
    </div>
  )
}

function ProjectDetails({ project }) {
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
      {/* private projects with no public links: offer a walkthrough */}
      {!project.links.live && !project.links.code && (
        <div className="project-actions">
          <a href="#contact" className="btn btn-primary">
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

export default function Projects() {
  const [active, setActive] = useState(0)
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <Carousel active={active} onSelect={setActive} />
      <ProjectDetails project={projects[active]} />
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
