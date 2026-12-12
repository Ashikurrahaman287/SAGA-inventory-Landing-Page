import { useEffect, useState } from 'react'

type BackToTopProps = {
  lightboxOpen: boolean
}

function BackToTop({ lightboxOpen }: BackToTopProps) {
  const [scrollVisible, setScrollVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrollVisible(window.scrollY > 600)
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
  }, [])

  const visible = scrollVisible && !lightboxOpen

  const handleClick = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })

    const target = document.getElementById('top')
    target?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'visible' : ''}`}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 20V4M5 11l7-7 7 7" />
      </svg>
    </button>
  )
}

export default BackToTop
