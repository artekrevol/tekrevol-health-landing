import { useReveal } from '../hooks/useReveal'
import TopBar from '../components/TopBar'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import ProblemStats from '../components/ProblemStats'
import PillarGrid from '../components/PillarGrid'
import WhyUs from '../components/WhyUs'
import DeliveryRail from '../components/DeliveryRail'
import MidCTA from '../components/MidCTA'
import Outcomes from '../components/Outcomes'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

export default function Home() {
  useReveal()

  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <TrustStrip />
        <ProblemStats />
        <PillarGrid />
        <WhyUs />
        <DeliveryRail />
        <MidCTA />
        <Outcomes />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
