import { Link } from 'react-router-dom'
import { ArrowRight } from './icons'

// Renders a CTA whose target decides the element:
//   "/path" or "/#hash"  -> <Link> (client route, hash handled by ScrollToTop)
//   "#hash"              -> in-page anchor (smooth scroll via CSS)
//   "tel:" / "mailto:"   -> plain anchor
export default function CTA({ target = '#', label, variant = 'primary', arrow = false, className = '', onClick }) {
  const cls = `btn btn-${variant} ${arrow ? 'btn-arrow' : ''} ${className}`.trim()
  const content = (
    <>
      {label}
      {arrow && <ArrowRight color={variant === 'primary' ? '#fff' : '#fff'} />}
    </>
  )

  if (target.startsWith('/')) {
    return (
      <Link to={target} className={cls} onClick={onClick}>
        {content}
      </Link>
    )
  }
  return (
    <a href={target} className={cls} onClick={onClick}>
      {content}
    </a>
  )
}
