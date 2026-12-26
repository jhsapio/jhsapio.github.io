import Section from './Section.jsx'
import { projects } from '../data.js'
import './Projects.css'

function FeaturedProject({ project }) {
  return (
    <article className="project-featured">
      <div className="project-body">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>
      </div>
    </article>
  )
}

export default function Projects() {
  const [featured] = projects
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <FeaturedProject project={featured} />
    </Section>
  )
}
