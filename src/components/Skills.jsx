import Section from './Section.jsx'
import { skills } from '../data.js'
import './Skills.css'

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with">
      <div className="skills-grid">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <ul className="skill-list">
              {g.items.map((s) => (
                <li key={s.name} className="skill-chip">
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
