import Banner from './components/Banner.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'

export default function App() {
  return (
    <>
      <Banner />
      <Navbar />
      <main id="top">
        <Hero />
        <About />
      </main>
    </>
  )
}
