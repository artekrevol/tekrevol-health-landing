export default function ProblemSection({ data }) {
  return (
    <section className="bg-white py-[84px]">
      <div className="wrap">
        <div className="reveal mx-auto mb-12 max-w-3xl text-center">
          <span className="kicker">{data.kicker}</span>
          <h2 className="text-[clamp(28px,3.4vw,42px)] text-ink">{data.h2}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate">{data.body}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.cards.map((card, i) => (
            <div
              key={card.title}
              className="reveal rounded-card border border-line bg-mist p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#D5DEE5] hover:shadow-[0_18px_40px_-22px_rgba(4,12,24,.4)]"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-[10px] bg-orange/10 font-display text-[15px] font-extrabold text-orange">
                {i + 1}
              </div>
              <h3 className="mb-2.5 text-[18px] tracking-tight text-ink">{card.title}</h3>
              <p className="text-[14.5px] leading-snug text-slate">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
