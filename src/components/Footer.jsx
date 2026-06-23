import Logo from './Logo'
import { footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-[#020910] py-10 pb-[30px] text-[13.5px] text-slateMuted">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-col gap-2">
          <Logo inner="#020910" size="sm" />
          <span className="text-[12.5px] text-slateMuted">{footer.tagline}</span>
          <span className="text-[12.5px] text-slateMuted/80">{footer.location}</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          {footer.legal.map((l) => (
            <a key={l} href="#" className="transition-colors hover:text-white">
              {l}
            </a>
          ))}
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  )
}
