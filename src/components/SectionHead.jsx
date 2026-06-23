// Centered section header used across light & dark sections.
export default function SectionHead({ kicker, title, sub, dark = false, className = '' }) {
  return (
    <div className={`reveal mx-auto mb-12 max-w-3xl text-center ${className}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2
        className={`text-[clamp(28px,3.4vw,42px)] ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-[17px] leading-relaxed ${dark ? 'text-[#AEBDC8]' : 'text-slate'}`}>
          {sub}
        </p>
      )}
    </div>
  )
}
