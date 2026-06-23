import SectionHead from './SectionHead'
import { outcomes, credLine } from '../data/content'

export default function Outcomes() {
  return (
    <section className="bg-white py-[84px]">
      <div className="wrap">
        <SectionHead kicker={outcomes.kicker} title={outcomes.h2} sub={outcomes.sub} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {outcomes.cards.map((c) => (
            <div key={c.label} className="reveal rounded-card border border-line bg-mist p-[30px] px-[26px]">
              <div className="font-display text-[42px] font-extrabold leading-none tracking-tightest text-ink">
                {c.big}
                {c.unit && (
                  <span className={`text-orange ${c.unit.length > 1 ? 'ml-1.5' : ''}`}>{c.unit}</span>
                )}
              </div>
              <div className="mb-1.5 mt-3 text-[15px] font-semibold text-ink">{c.label}</div>
              <div className="text-[14px] leading-snug text-slate">{c.desc}</div>
            </div>
          ))}
        </div>

        {/* quiet credibility line */}
        <p className="reveal mx-auto mt-14 max-w-3xl text-center text-[15px] leading-relaxed text-slateMuted">
          {credLine}
        </p>
      </div>
    </section>
  )
}
