import CTA from './CTA'
import { finalCta } from '../data/content'

export default function FinalCTA({ data = finalCta }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(700px 400px at 50% 120%,rgba(244,122,31,.18),transparent 60%)' }}
      />
      <div className="wrap relative z-[2] py-[80px] text-center">
        <h2 className="mb-[18px] text-[clamp(30px,4vw,48px)]">{data.h2}</h2>
        <p className="mx-auto mb-8 max-w-[560px] text-[18px] text-[#B6C5D0]">{data.body}</p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <CTA target={data.primaryCta.target} label={data.primaryCta.label} variant="primary" arrow />
          <CTA target={data.secondaryCta.target} label={data.secondaryCta.label} variant="ghost" />
        </div>
      </div>
    </section>
  )
}
