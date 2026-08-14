import ScrollHero from './components/ScrollHero'
import StatsBar from './components/StatsBar'
import Ticker from './components/Ticker'
import FeaturesSection from './components/FeaturesSection'
import ParallaxPanel from './components/ParallaxPanel'
import SpecsSection from './components/SpecsSection'
import ClosingCTA from './components/ClosingCTA'

export default function Home() {
  return (
    <main style={{ background: '#000' }}>
      <ScrollHero />
      <StatsBar />
      <Ticker />
      <FeaturesSection />
      <ParallaxPanel />
      <SpecsSection />
      <ClosingCTA />
    </main>
  )
}
