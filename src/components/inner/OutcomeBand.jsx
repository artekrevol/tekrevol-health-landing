import SectionHead from '../SectionHead'

// Reusable white outcome band with three big-number cards.
export default function OutcomeBand({ data }) {
  return (
    <section className="bg-white py-[84px]">
      <div className="wrap">
        <SectionHead kicker={data.kicker} title={data.h2} sub={data.sub} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.cards.map((c) => (
            <div key={c.label} className="reveal rounded-card border border-line bg-mist p-[30px] px-[26px]">
              <div className="font-display text-[42px] font-extrabold leading-none tracking-tightest text-ink">
                {c.big}
                {c.unit && (
                  <span className={`text-orange ${c.unit.length > 1 ? 'ml-1.5 text-[24px]' : ''}`}>
                    {c.unit}
                  </span>
                )}
              </div>
              <div className="mb-1.5 mt-3 text-[15px] font-semibold text-ink">{c.label}</div>
              <div className="text-[14px] leading-snug text-slate">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
