import { problem } from '../data/content'

export default function ProblemStats() {
  return (
    <section className="bg-white py-[84px]">
      <div className="wrap">
        <div className="reveal mx-auto mb-12 max-w-3xl text-center">
          <span className="kicker">{problem.kicker}</span>
          <h2 className="text-[clamp(28px,3.4vw,42px)] text-ink">{problem.h2}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate">{problem.body}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problem.stats.map((s) => (
            <div
              key={s.label}
              className="reveal rounded-card border border-line bg-mist p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#D5DEE5] hover:shadow-[0_18px_40px_-22px_rgba(4,12,24,.4)]"
            >
              <div className="font-display text-[44px] font-extrabold leading-none tracking-tightest text-orange">
                {s.big}
              </div>
              <p className="mt-3.5 text-[14.5px] leading-snug text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
