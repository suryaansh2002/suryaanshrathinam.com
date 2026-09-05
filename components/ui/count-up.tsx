"use client"

import { useEffect, useRef, useState } from "react"

interface CountUpProps {
  end: number
  duration?: number
  suffix?: string
  className?: string
}

/**
 * Animated counter that is safe for server rendering.
 *
 * The final value is rendered on the server and on the first client paint, so
 * crawlers, users with JavaScript disabled, and slow connections all see the
 * real number instead of "0". Once the element scrolls into view the number
 * counts up from 0 to `end`. Users who prefer reduced motion, and browsers
 * without IntersectionObserver, simply keep the final value.
 */
export function CountUp({ end, duration = 1500, suffix = "", className }: CountUpProps) {
  const [count, setCount] = useState(end)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node || hasAnimated.current) return

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      setCount(end)
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return
        hasAnimated.current = true
        observer.disconnect()

        const start = performance.now()
        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(progress < 1 ? Math.floor(end * eased) : end)
          if (progress < 1) frame = requestAnimationFrame(animate)
        }
        frame = requestAnimationFrame(animate)
      },
      { threshold: 0.5 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [end, duration])

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  )
}
