import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import { GitHubIcon } from './Icons.jsx'
import './GitHubActivity.css'

const USER = profile.links.github.split('/').pop()
const WEEKS = 26 // about six months fits nicely beside the About text

// public mirror of the GitHub contribution graph (allows browser requests)
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`

// e.g. "14 contributions on Dec 22, 2026"
function describe(day) {
  const when = new Date(day.date + 'T00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
  const n = day.count
  return `${n === 0 ? 'No' : n} contribution${n === 1 ? '' : 's'} on ${when}`
}

// turn the list of days into columns of 7 (Sunday to Saturday)
function toWeeks(days) {
  const recent = days.slice(-WEEKS * 7)
  const pad = new Date(recent[0].date + 'T00:00').getDay()
  const cells = [...Array(pad).fill(null), ...recent]
  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks.slice(-WEEKS)
}

export default function GitHubActivity() {
  const [data, setData] = useState(null)

  useEffect(() => {
    let alive = true
    fetch(API)
      .then((r) => r.json())
      .then((json) => alive && setData(json))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="activity-card">
      <div className="activity-head">
        <h3>GitHub activity</h3>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="activity-link"
        >
          <GitHubIcon />@{USER}
        </a>
      </div>
      {data && (
        <div className="activity-grid" style={{ '--weeks': WEEKS }}>
          {toWeeks(data.contributions).map((week, w) => (
            <div key={w} className="activity-week">
              {week.map((day, d) =>
                day ? (
                  <span
                    key={day.date}
                    className="activity-day"
                    data-level={day.level}
                    title={describe(day)}
                  />
                ) : (
                  <span key={`pad-${d}`} className="activity-day empty" />
                )
              )}
            </div>
          ))}
        </div>
      )}
      <div className="activity-foot">
        <p className="activity-note">
          {data
            ? `${data.total.lastYear} contributions in the last year`
            : 'Last 6 months'}
        </p>
        <div className="activity-legend" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className="activity-day" data-level={level} />
          ))}
          More
        </div>
      </div>
    </div>
  )
}
