import { Link } from 'react-router-dom'
import { Icon } from './icons'
import SectionHead from './SectionHead'
import { pillars } from '../data/content'

export default function PillarGrid() {
  return (
    <section className="scroll-mt-24 bg-mist py-[84px]">
      <div className="wrap">
        <SectionHead kicker={pillars.kicker} title={pillars.h2} sub={pillars.sub} />

        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {pillars.cards.map((card) => (
            <article
              key={card.id}
              id={card.id}
              className="reveal flex scroll-mt-24 flex-col rounded-card border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_22px_46px_-24px_rgba(4,12,24,.45)]"
            >
              <div className="mb-[18px] flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-gradient-to-br from-navyCard to-[#13354B] text-orange">
                <Icon name={card.icon} size={24} />
              </div>

              <h3 className="text-[20px] tracking-tighter2 text-ink">{card.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-snug text-slate">{card.oneLiner}</p>

              <ul className="mt-5 flex flex-col gap-2 border-t border-dashed border-line pt-5">
                {card.links.map((link) => (
                  <li key={link.route}>
                    <Link
                      to={link.route}
                      className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[14.5px] font-semibold text-ink transition-colors hover:bg-mist"
                    >
                      <span className="group-hover:text-orange">{link.label}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="flex-shrink-0 text-orange transition-transform group-hover:translate-x-1"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
