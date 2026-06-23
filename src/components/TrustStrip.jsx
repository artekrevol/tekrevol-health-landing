import { Icon } from './icons'
import { trust } from '../data/content'

export default function TrustStrip() {
  return (
    <section className="border-b border-line bg-mist">
      <div className="wrap py-[34px] pb-[30px]">
        <p className="mb-[22px] text-center font-display text-[13px] font-semibold uppercase tracking-[.12em] text-slateMuted">
          {trust.lead}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          {trust.logos.map((l) => (
            <div
              key={l.name}
              className="flex h-[62px] min-w-[150px] items-center justify-center rounded-xl border border-line bg-white px-[22px] font-display text-[15px] font-bold tracking-[.02em] text-[#37485A]"
            >
              {l.name}
              {l.sub && <span className="ml-1 text-[13px] font-normal text-slateMuted">{l.sub}</span>}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-[34px] gap-y-3.5 border-t border-line pt-[22px]">
          {trust.badges.map((b, i) => (
            <div key={i} className="flex items-center gap-[9px] text-[14px] font-semibold text-ink">
              <span className="flex-shrink-0 text-orange">
                <Icon name={b.icon} size={17} strokeWidth={2} />
              </span>
              <span className="text-orange">{b.strong}</span>
              <span className="-ml-1.5 font-medium text-slateMuted">{b.muted}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
