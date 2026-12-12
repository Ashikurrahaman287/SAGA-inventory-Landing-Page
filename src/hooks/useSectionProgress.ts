import { useEffect } from 'react'

function useSectionProgress(selector: string, variableName: string) {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>(selector)
    if (!section) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      section.style.setProperty(variableName, '1')
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const lineRange = rect.height - 48
      const progress = lineRange > 0
        ? (window.innerHeight / 2 - rect.top - 24) / lineRange
        : 0
      section.style.setProperty(variableName, String(Math.min(1, Math.max(0, progress))))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [selector, variableName])
}

export default useSectionProgress
