import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// On route change: jump to top, or smooth-scroll to a #hash target if present
// (e.g. navigating to "/#audit" from a calculator page).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
