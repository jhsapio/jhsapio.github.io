import { useState } from 'react'
import Section from './Section.jsx'
import { skills } from '../data.js'
import { CheckCircleIcon, CodeIcon, DatabaseIcon, WrenchIcon } from './Icons.jsx'
import './Skills.css'

const groupIcons = {
  Frontend: CodeIcon,
  'Backend & Data': DatabaseIcon,
  'QA & Testing': CheckCircleIcon,
  Tools: WrenchIcon
}

// same icon set as the GitHub profile README
const iconUrl = (id) => `https://skillicons.dev/icons?i=${id}`

function SkillGroup({ group, items }) {
  const GroupIcon = groupIcons[group]
  return (
    <div className="skill-group">
      <h3>
        {GroupIcon && (
          <span className="group-icon">
            <GroupIcon />
          </span>
        )}
        {group}
      </h3>
      <ul className="skill-list">
        {items.map((s) => (
          <li key={s.name} className="skill-chip">
            {s.icon && (
              <img
                src={iconUrl(s.icon)}
                alt=""
                width="18"
                height="18"
                loading="lazy"
              />
            )}
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

const ALL = 'All'
const tabs = [ALL, ...skills.map((g) => g.group)]

export default function Skills() {
  const [filter, setFilter] = useState(ALL)
  const shown = filter === ALL ? skills : skills.filter((g) => g.group === filter)

  return (
    <Section id="skills" label="Skills" title="What I work with">
      <div className="skill-tabs" role="group" aria-label="Filter skills">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            className={t === filter ? 'skill-tab active' : 'skill-tab'}
            aria-pressed={t === filter}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {shown.map((g) => (
          <SkillGroup key={g.group} group={g.group} items={g.items} />
        ))}
      </div>
    </Section>
  )
}
