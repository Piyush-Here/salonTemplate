import Nav from './components/Nav'
import Hero from './components/Hero'
import AboutStrip from './components/AboutStrip'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Team from './components/Team'
import Booking from './components/Booking'
import Contact from './components/Contact'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import './App.css'

function App() {
  useScrollAnimation()

  return (
    <>
      <Nav />
      <Hero />
      <AboutStrip />
      <Services />
      <Gallery />
      <Team />
      <Booking />
      <Contact />
      <footer style={{
        background: 'var(--dark)',
        color: 'rgba(255,252,250,.25)',
        textAlign: 'center',
        padding: '2rem',
        fontSize: '.83rem',
        fontFamily: 'var(--font-display)',
        fontStyle: 'italic',
        letterSpacing: '.05em'
      }}>
        © 2025 Lumière Salon · Bhubaneswar · Where Every Woman Leaves More Beautiful
      </footer>
    </>
  )
}

export default App
