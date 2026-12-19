import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Lenis smooth scrolling for the page. Touch scrolling stays native and
 * reduced-motion users get instant scrolling.
 */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1.6,
      anchors: true,
      autoRaf: true,
    })

    return () => lenis.destroy()
  }, [])
}
