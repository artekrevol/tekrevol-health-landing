import { Link } from 'react-router-dom'
import CTA from '../CTA'

export default function InnerHero({ data }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* radial-gradient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 500px at 18% 8%, rgba(244,122,31,.16), transparent 60%), radial-gradient(1000px 600px at 90% 30%, rgba(27,90,140,.30), transparent 60%)',
        }}
      />
      {/* faint pipeline grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)',
          backgroundSize: '46px 46px',
          WebkitMaskImage: 'radial-gradient(700px 500px at 70% 40%,#000,transparent 75%)',
          maskImage: 'radial-gradient(700px 500px at 70% 40%,#000,transparent 75%)',
        }}
      />

      <div className="wrap relative max-w-3xl py-[62px] max-lg:py-[44px]">
        {/* breadcrumb */}
        <nav className="mb-[22px] flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#7E92A3]">
          {data.breadcrumb.map((crumb, i) => {
            const isLast = i === data.breadcrumb.length - 1
            return (
              <span key={crumb} className="flex items-center gap-2">
                {i === 0 ? (
                  <Link to="/" className="transition-colors hover:text-white">
                    {crumb}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-[#C2CDD6]' : undefined}>{crumb}</span>
                )}
                {!isLast && <span className="text-orange">→</span>}
              </span>
            )
          })}
        </nav>

        <div className="mb-[22px] inline-flex items-center gap-[9px] rounded-[30px] border border-orange/30 bg-orange/[.12] px-[15px] py-2 font-display text-[12.5px] font-semibold uppercase tracking-[.14em] text-[#FFB877]">
          <span className="pulse" /> {data.eyebrow}
        </div>

        <h1 className="text-[clamp(32px,4.4vw,52px)]">{data.h1}</h1>
        <p className="mb-[30px] mt-5 max-w-[600px] text-[18px] leading-[1.6] text-[#C2CDD6]">{data.sub}</p>

        <div className="mb-[38px] flex flex-wrap gap-3.5">
          <CTA target={data.primaryCta.target} label={data.primaryCta.label} variant="primary" arrow />
          <CTA target={data.secondaryCta.target} label={data.secondaryCta.label} variant="ghost" />
        </div>

        <div className="flex flex-wrap gap-[30px] border-t border-white/10 pt-[26px]">
          {data.stats.map((s) => (
            <div key={s.label}>
              <span className="block font-display text-[26px] font-extrabold leading-none text-white">
                {s.n}
                {s.accent && <span className="text-orange">{s.accent}</span>}
              </span>
              <span className="mt-1.5 block text-[12.5px] text-[#90A1AE]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
