import { Link } from 'react-router-dom'
import { LogoMark } from './icons'
import { site } from '../data/content'

export default function Logo({ inner = '#04161E', size = 'md', className = '' }) {
  const markSize = size === 'sm' ? 22 : 26
  const textSize = size === 'sm' ? 'text-[18px]' : 'text-[18px] sm:text-[22px]'

  return (
    <Link
      to="/"
      className={`flex shrink-0 items-center gap-2.5 font-display font-extrabold tracking-[.04em] text-white ${className}`}
    >
      <LogoMark inner={inner} size={markSize} />
      <span className={`whitespace-nowrap leading-none ${textSize}`}>
        {site.brand.tek}
        <b className="text-orange">{site.brand.revol}</b>
        <span className="ml-1.5 hidden align-baseline text-[0.6em] font-normal text-slateMuted min-[400px]:inline">
          · {site.brand.sub}
        </span>
      </span>
    </Link>
  )
}
