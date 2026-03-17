import { useSmoothScroll } from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import HeroSection from './components/Hero/HeroSection'
import TerminalSection from './components/Terminal/TerminalSection'
import TracksSection from './components/Tracks/TracksSection'
import ScheduleSection from './components/Schedule/ScheduleSection'
import TeamSection from './components/Team/TeamSection'
import RegisterSection from './components/Register/RegisterSection'

function App() {
  useSmoothScroll()

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <HeroSection />
      <TerminalSection />
      <TracksSection />
      <ScheduleSection />
      <TeamSection />
      <RegisterSection />
    </div>
  )
}

export default App
