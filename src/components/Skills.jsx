import { useState } from 'react'
import Section from './Section.jsx'
import { howIWork, learning, skills } from '../data.js'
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

function SkillGroup({ group, items, index }) {
  const GroupIcon = groupIcons[group]
  return (
    <div className="skill-group" style={{ '--i': index }}>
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
          <li
            key={s.name}
            className={s.capstone ? 'skill-chip used' : 'skill-chip'}
            title={s.capstone ? 'Used in MSU-SDVS (capstone)' : undefined}
          >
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
            {s.capstone && <span className="used-dot" aria-label="used in capstone" />}
          </li>
        ))}
      </ul>
    </div>
  )
}

const allSkills = skills.flatMap((g) => g.items)
const usedCount = allSkills.filter((s) => s.capstone).length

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
      <p className="skills-summary">
        {allSkills.length} skills across {skills.length} areas ·{' '}
        <span className="used-dot" aria-hidden="true" /> {usedCount} used in
        my capstone, MSU-SDVS
      </p>
      {/* the key makes the cards play their fade-in again on every switch */}
      <div
        key={filter}
        className={shown.length === 1 ? 'skills-grid single' : 'skills-grid'}
      >
        {shown.map((g, i) => (
          <SkillGroup key={g.group} group={g.group} items={g.items} index={i} />
        ))}
      </div>
      <div className="skills-extra">
        <div className="extra-card">
          <h3>How I work</h3>
          <ul className="check-list">
            {howIWork.map((item) => (
              <li key={item}>
                <CheckCircleIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="extra-card">
          <h3>Currently learning</h3>
          <ul className="learning-list">
            {learning.map((l) => (
              <li key={l.name}>
                <span className="learning-name">
                  {l.icon && (
                    <img
                      src={iconUrl(l.icon)}
                      alt=""
                      width="20"
                      height="20"
                      loading="lazy"
                    />
                  )}
                  {l.name}
                </span>
                <span className="learning-note">{l.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
