import { useEffect } from 'react'

/* Scroll-reveal — mirrors the IntersectionObserver in the original
   site.js. Any element rendered with className "reveal" fades/slides in
   once it enters the viewport. Runs after mount (and re-scans when `deps`
   change) so dynamically rendered cards are picked up too. */
export function useReveal(deps = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )
    document.querySelectorAll('.reveal:not(.in)').forEach((r) => io.observe(r))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
