import { Link, useLocation } from 'react-router-dom'
// useLocation used by the route handler below
import { useReveal } from '../hooks/useReveal'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import { ArrowRight } from '../components/icons'
import { innerPages } from '../data/content'
import { fullPages } from '../data/pages'
import FullInnerPage from './FullInnerPage'

// Inner-route handler. If a full page config exists for this route, render the
// full calculator template; otherwise fall through to the generic placeholder.
export default function InnerPage() {
  const { pathname } = useLocation()

  if (fullPages[pathname]) {
    return <FullInnerPage config={fullPages[pathname]} route={pathname} />
  }

  return <GenericInnerPage pathname={pathname} />
}

// Generic stub for the inner pages that don't have a full config yet.
function GenericInnerPage({ pathname }) {
  const meta = innerPages[pathname] ?? {
    pillar: '',
    title: 'Calculator',
    blurb: 'This calculator is coming soon.',
  }
  useReveal([pathname])

  return (
    <>
      <TopBar />
      <main className="relative overflow-hidden bg-navy text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(900px 500px at 18% 8%, rgba(244,122,31,.16), transparent 60%), radial-gradient(1000px 600px at 90% 30%, rgba(27,90,140,.30), transparent 60%)',
          }}
        />
        <div className="wrap relative min-h-[70vh] py-[72px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#90A1AE] transition-colors hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Back to home
          </Link>

          <div className="reveal mt-10 max-w-[760px]">
            {meta.pillar && (
              <span className="mb-[18px] inline-flex items-center gap-[9px] rounded-[30px] border border-orange/30 bg-orange/[.12] px-[15px] py-2 font-display text-[12.5px] font-semibold uppercase tracking-[.14em] text-[#FFB877]">
                {meta.pillar}
              </span>
            )}
            <h1 className="text-[clamp(32px,4.4vw,52px)]">{meta.title}</h1>
            <p className="mt-5 max-w-[560px] text-[18px] leading-[1.6] text-[#C2CDD6]">{meta.blurb}</p>
          </div>

          {/* calculator placeholder */}
          <div className="reveal mt-12 max-w-[760px] rounded-[20px] border border-white/[.08] bg-navyCard p-10 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange/10 text-orange">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <path d="M8 6h8M8 10h8M8 14h3M8 18h3M15 14h1M15 18h1" />
              </svg>
            </div>
            <h2 className="text-[22px] text-white">Calculator coming soon</h2>
            <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-relaxed text-[#9DB0BD]">
              We're wiring this one up. In the meantime, book a free workflow audit and we'll run
              the numbers with you directly.
            </p>
            <Link to="/#audit" className="btn btn-primary btn-arrow mx-auto mt-7">
              Get a free workflow audit
              <ArrowRight />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
