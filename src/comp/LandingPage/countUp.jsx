/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react"

// Turns "1,200+" into { target: 1200, suffix: "+" }
const parse = (value) => {
  const match = String(value).match(/^([\d,]+)(.*)$/)
  if (!match) return { target: null, suffix: "" }
  return { target: Number(match[1].replace(/,/g, "")), suffix: match[2] }
}

const CountUp = ({ value, duration = 1800 }) => {
  const { target, suffix } = parse(value)
  const ref = useRef(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (target === null) return undefined

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setCurrent(target)
      return undefined
    }

    let frame
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        // Short pause so the card has finished fading in before the numbers move
        timer = setTimeout(() => {
          const start = performance.now()
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3) // starts fast, slows at the end
            setCurrent(Math.round(target * eased))
            if (progress < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        }, 350)
      },
      // Only start once the number is well inside the screen, not at the very bottom edge
      { threshold: 1, rootMargin: "0px 0px -25% 0px" }
    )

    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  if (target === null) return <span>{value}</span>

  return (
    <span ref={ref} aria-label={String(value)}>
      {current.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}

export default CountUp