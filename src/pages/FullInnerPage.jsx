import { useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import InnerHero from '../components/inner/InnerHero'
import ProblemSection from '../components/inner/ProblemSection'
import HowItWorks from '../components/inner/HowItWorks'
import CalculatorSection from '../components/inner/CalculatorSection'
import SelfAssessment from '../components/inner/SelfAssessment'
import OutcomeBand from '../components/inner/OutcomeBand'

// Renders a complete calculator inner page from a config object.
// Reused by every full inner page; the only per-page difference is the config.
export default function FullInnerPage({ config, route }) {
  useReveal([route])

  // Page-specific document title + meta description.
  useEffect(() => {
    if (!config.meta) return
    const prevTitle = document.title
    document.title = config.meta.title
    const tag = document.querySelector('meta[name="description"]')
    const prevDesc = tag?.getAttribute('content')
    if (tag && config.meta.description) tag.setAttribute('content', config.meta.description)
    return () => {
      document.title = prevTitle
      if (tag && prevDesc != null) tag.setAttribute('content', prevDesc)
    }
  }, [config])

  return (
    <>
      <TopBar />
      <main>
        <InnerHero data={config.hero} />
        <ProblemSection data={config.problem} />
        <HowItWorks data={config.howItWorks} />
        {/* Calculator by default; self-assessment when a page supplies an
            `assessment` block instead of a `calculator` (e.g. /family-portal). */}
        {config.assessment ? (
          <SelfAssessment data={config.assessment} page={route} />
        ) : (
          <CalculatorSection data={config.calculator} page={route} />
        )}
        <OutcomeBand data={config.outcomes} />
        <FAQ data={config.faq} />
        <FinalCTA data={config.finalCta} />
      </main>
      <Footer />
    </>
  )
}
