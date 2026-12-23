import Section from './Section.jsx'
import { profile } from '../data.js'
import './ComingSoon.css'

// placeholder for a section that is not built yet, so nav links still work;
// each one is replaced by the real section on its day
export default function ComingSoon({ id, label, arriving }) {
  const email = profile.links.email
  return (
    <Section id={id} label={label} title="Coming soon">
      <div className="coming-card">
        <span className="coming-tag">🛠️ In progress · arriving {arriving}</span>
        <p>
          I'm still building this part of the portfolio. Check back in a day or
          two.
        </p>
        {id === 'contact' && email && (
          <p>
            In the meantime, you can reach me at{' '}
            <a href={email}>{email.replace('mailto:', '')}</a>.
          </p>
        )}
      </div>
    </Section>
  )
}
