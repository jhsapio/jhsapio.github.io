import Banner from './components/Banner.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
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
        <Skills />
        <Projects />
        {/* replaced one by one by the real sections */}
        <ComingSoon id="education" label="Education" arriving="Dec 28" />
        <ComingSoon id="contact" label="Contact" arriving="Dec 28" />
      </main>
      <BackToTop />
    </>
  )
}
