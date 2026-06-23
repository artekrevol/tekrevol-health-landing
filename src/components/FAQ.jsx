import { useState, useRef } from 'react'
import { Chevron } from './icons'
import { faq } from '../data/content'

function QA({ item, isOpen, onToggle }) {
  const ansRef = useRef(null)
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="relative w-full cursor-pointer py-[22px] pr-10 text-left font-display text-[17px] font-semibold tracking-tight text-white"
      >
        {item.q}
        <Chevron
          className={`absolute right-1 top-1/2 -translate-y-1/2 text-orange transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        ref={ansRef}
        style={{ maxHeight: isOpen ? ansRef.current?.scrollHeight ?? 400 : 0 }}
        className="overflow-hidden transition-[max-height] duration-300 ease-out"
      >
        <p className="pb-[22px] pr-[30px] text-[15px] leading-[1.65] text-[#A9BAC6]">{item.a}</p>
      </div>
    </div>
  )
}

export default function FAQ({ data = faq }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-navyBand py-[84px] text-white">
      <div className="wrap">
        <div className="reveal mx-auto mb-[38px] max-w-3xl text-center">
          <span className="kicker">{data.kicker}</span>
          <h2 className="text-[clamp(28px,3.4vw,42px)] text-white">{data.h2}</h2>
        </div>

        <div className="mx-auto max-w-[820px]">
          {data.items.map((item, i) => (
            <QA
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
