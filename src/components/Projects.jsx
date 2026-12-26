import Section from './Section.jsx'
import { profile, projects } from '../data.js'
import './Projects.css'

const iconUrl = (id) => `https://skillicons.dev/icons?i=${id}`

// a drawn mini dashboard that stands in until the real screenshots
// (with sample data only) are added
function PreviewSketch() {
  const bars = [45, 70, 55, 90, 65, 80, 50]
  return (
    <figure className="project-preview">
      <div className="sketch" aria-hidden="true">
        <div className="sketch-top">
          <span />
          <span />
          <span />
        </div>
        <div className="sketch-cards">
          <i />
          <i />
          <i />
        </div>
        <div className="sketch-chart">
          {bars.map((h, i) => (
            <b key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <figcaption>Screenshots with sample data coming Dec 27</figcaption>
    </figure>
  )
}

function FeaturedProject({ project }) {
  return (
    <article className="project-featured">
      {project.image ? (
        <img
          className="project-shot"
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          width="1200"
          height="591"
          loading="lazy"
        />
      ) : (
        <PreviewSketch />
      )}
      <div className="project-body">
        <ul className="project-badges">
          {project.badges.map((b) => (
            <li key={b}>{b}</li>
          ))}
          {!project.links.code && <li className="muted">Private repo</li>}
        </ul>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>
        <dl className="project-stats">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="project-lists">
          <div>
            <h4>Features</h4>
            <ul className="project-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>My part</h4>
            <ul className="project-list mine">
              {project.myPart.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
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
        {!project.links.live && (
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
      </div>
    </article>
  )
}

export default function Projects() {
  const [featured] = projects
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <FeaturedProject project={featured} />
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
