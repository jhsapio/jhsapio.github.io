import './Section.css'

// shared wrapper so every section (About, Skills, Projects…) looks the same
export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <p className="section-label">{label}</p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}
