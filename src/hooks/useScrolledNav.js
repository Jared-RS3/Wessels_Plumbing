import { useEffect, useState } from 'react'

/* Returns true once the page is scrolled past 40px — drives the nav's
   solid/transparent state, same threshold as the original site.js. */
export function useScrolledNav(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
