import Banner from './components/Banner.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import ComingSoon from './components/ComingSoon.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <Banner />
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        {/* replaced one by one by the real sections */}
        <ComingSoon id="skills" label="Skills" arriving="Dec 24" />
        <ComingSoon id="projects" label="Projects" arriving="Dec 26" />
        <ComingSoon id="education" label="Education" arriving="Dec 28" />
        <ComingSoon id="contact" label="Contact" arriving="Dec 28" />
      </main>
      <BackToTop />
    </>
  )
}
