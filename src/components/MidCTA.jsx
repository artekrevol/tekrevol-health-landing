import { ArrowRight } from './icons'
import { midCta } from '../data/content'

export default function MidCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navyBand to-[#0A2A3D] text-white">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(244,122,31,.22),transparent 70%)' }}
      />
      <div className="wrap relative z-[2] flex flex-wrap items-center justify-between gap-9 py-[54px]">
        <div>
          <h2 className="max-w-[640px] text-[clamp(26px,3vw,36px)]">{midCta.h2}</h2>
          <p className="mt-3 max-w-[560px] text-[16px] text-[#B6C5D0]">{midCta.body}</p>
        </div>
        <a href="#audit" className="btn btn-primary btn-arrow">
          {midCta.cta}
          <ArrowRight />
        </a>
      </div>
    </section>
  )
}
