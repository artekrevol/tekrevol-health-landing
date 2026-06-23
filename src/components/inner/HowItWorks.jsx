import SectionHead from '../SectionHead'

// Dark navy step rail (matches the home page DeliveryRail style).
export default function HowItWorks({ data }) {
  return (
    <section className="relative overflow-hidden bg-navy py-[84px] text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(800px 400px at 50% 0%,rgba(244,122,31,.1),transparent 60%)' }}
      />
      <div className="wrap relative">
        <SectionHead kicker={data.kicker} title={data.h2} sub={data.sub} dark />

        <div
          className={`relative mt-[18px] grid grid-cols-1 gap-[18px] ${
            data.steps.length === 3 ? 'lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {data.steps.map((step, i) => {
            const isLast = i === data.steps.length - 1
            return (
              <div
                key={step.title}
                className="reveal relative z-[2] rounded-[14px] border border-white/[.08] bg-navyCard p-6 pl-5"
              >
                <div className="mb-3.5 flex items-center gap-2.5 font-display text-[13px] font-extrabold tracking-[.1em] text-orange">
                  {String(i + 1).padStart(2, '0')}
                  <span className="h-px flex-1 bg-gradient-to-r from-orange/50 to-transparent" />
                </div>
                <h4 className="mb-2 text-[16.5px] text-white">{step.title}</h4>
                <p className="text-[13.5px] leading-snug text-[#9DB0BD]">{step.body}</p>

                {!isLast && (
                  <span className="absolute right-[-13px] top-1/2 z-[3] hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_0_4px_rgba(244,122,31,.18)] lg:block" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
