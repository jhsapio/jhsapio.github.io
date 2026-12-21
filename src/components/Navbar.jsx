import './Navbar.css'

const sections = ['about', 'skills', 'projects', 'education', 'contact']

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          John Hero Sapio<span className="accent">.</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          {sections.map((s) => (
            <a key={s} href={`#${s}`}>
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
