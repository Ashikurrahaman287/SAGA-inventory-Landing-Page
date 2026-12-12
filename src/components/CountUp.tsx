import { useLayoutEffect, useRef } from 'react'

type CountUpProps = {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
}

const format = (n: number, decimals: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/**
 * Counts up to `value` the first time it scrolls into view.
 * Writes straight to the DOM (no per-frame React renders) and renders the final
 * value immediately when reduced motion is requested or IntersectionObserver is missing.
 */
function CountUp({ value, prefix = '', suffix = '', decimals = 0, duration = 900 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const finalText = `${prefix}${format(value, decimals)}${suffix}`
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      node.textContent = finalText
      return
    }

    node.textContent = `${prefix}${format(0, decimals)}${suffix}`
    let frame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        node.textContent = progress < 1 ? `${prefix}${format(value * eased, decimals)}${suffix}` : finalText
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, prefix, suffix, decimals, duration])

  return (
    <>
      <span ref={ref} className="count-up" aria-hidden="true" />
      <span className="sr-only">{`${prefix}${format(value, decimals)}${suffix}`}</span>
    </>
  )
}

export default CountUp
