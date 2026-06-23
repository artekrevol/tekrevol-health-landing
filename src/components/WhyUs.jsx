import { Icon } from './icons'
import SectionHead from './SectionHead'
import { whyUs } from '../data/content'

export default function WhyUs() {
  return (
    <section className="bg-white py-[84px]">
      <div className="wrap">
        <SectionHead kicker={whyUs.kicker} title={whyUs.h2} sub={whyUs.sub} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.cards.map((c) => (
            <div
              key={c.title}
              className="reveal rounded-card border border-line bg-white p-[26px] transition-all duration-200 hover:-translate-y-1 hover:border-[#D5DEE5] hover:shadow-[0_18px_40px_-22px_rgba(4,12,24,.4)]"
            >
              <div className="mb-[18px] flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-orange/10 text-orange">
                <Icon name={c.icon} size={22} />
              </div>
              <h3 className="mb-2.5 text-[18px] tracking-tight text-ink">{c.title}</h3>
              <p className="text-[14.5px] leading-snug text-slate">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
