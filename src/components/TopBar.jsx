import { Link } from 'react-router-dom'
import { Icon } from './icons'
import Logo from './Logo'
import CTA from './CTA'
import { site, navLinks } from '../data/content'

export default function TopBar() {
  return (
    <header className="sticky top-0 z-[60] border-t-[3px] border-orange border-b border-white/[.06] bg-navy/90 backdrop-blur-[10px]">
      <div className="wrap flex h-[70px] items-center justify-between">
        <Logo />

        {/* center nav (desktop) */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              to={`/${l.href}`}
              className="text-[14px] font-medium text-[#cfd8df] transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-[18px]">
          <a
            href={`tel:${site.phone}`}
            className="hidden items-center gap-2 text-[14px] font-semibold text-[#cfd8df] sm:flex"
          >
            <span className="text-orange">
              <Icon name="phone" size={15} strokeWidth={2} />
            </span>
            {site.phoneLabel}
          </a>
          <CTA
            target="/#audit"
            label="Get a free audit"
            variant="primary"
            className="max-[480px]:px-[18px] max-[480px]:text-[13px]"
          />
        </div>
      </div>
    </header>
  )
}
