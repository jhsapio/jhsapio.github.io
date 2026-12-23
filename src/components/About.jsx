import Section from './Section.jsx'
import GitHubActivity from './GitHubActivity.jsx'
import { about } from '../data.js'
import './About.css'

export default function About() {
  return (
    <Section id="about" label="About me" title="A little about me">
      <div className="about-grid">
        <div className="about-text">
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <GitHubActivity />
      </div>
    </Section>
  )
}
