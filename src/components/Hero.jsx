import AuditForm from './AuditForm'
import { ArrowRight } from './icons'
import { hero } from '../data/content'

export default function Hero() {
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

      <div className="wrap relative grid grid-cols-1 items-center gap-[38px] pb-[72px] pt-[42px] lg:grid-cols-[1.15fr_.95fr] lg:gap-12 lg:pt-[62px]">
        {/* copy */}
        <div>
          <div className="mb-[22px] inline-flex items-center gap-[9px] rounded-[30px] border border-orange/30 bg-orange/[.12] px-[15px] py-2 font-display text-[12.5px] font-semibold uppercase tracking-[.14em] text-[#FFB877]">
            <span className="pulse" /> {hero.eyebrow}
          </div>

          <h1 className="mb-5 text-[clamp(34px,4.6vw,56px)]">
            {hero.h1.map((part, i) => (
              <span key={i} className={part.accent ? 'text-orange' : undefined}>
                {part.text}
              </span>
            ))}
          </h1>

          <p className="mb-[30px] max-w-[540px] text-[18px] leading-[1.6] text-[#C2CDD6]">{hero.sub}</p>

          <div className="mb-[38px] flex flex-wrap gap-3.5">
            <a href="#audit" className="btn btn-primary btn-arrow">
              {hero.primaryCta}
              <ArrowRight />
            </a>
            <a href="#how" className="btn btn-ghost">
              {hero.secondaryCta}
            </a>
          </div>

          <div className="flex flex-wrap gap-[30px] border-t border-white/10 pt-[26px]">
            {hero.proof.map((s) => (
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

        {/* form card */}
        <AuditForm />
      </div>
    </section>
  )
}
