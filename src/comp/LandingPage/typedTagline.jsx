import { useEffect, useState } from "react"

const TEXT =
  "I\u2019m an AI Engineer and Researcher conducting independent research in machine learning. I\u2019m passionate about using machine learning to address challenges in healthcare, particularly in resource-constrained environments."

const START_DELAY = 700 // ms before typing begins
const SPEED = 11 // ms per letter (lower = faster)

const TypedTagline = () => {
  // With "reduce motion" switched on, the full text shows straight away
  const [count, setCount] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? TEXT.length
      : 0
  )

  useEffect(() => {
    if (count >= TEXT.length) return undefined
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? START_DELAY : SPEED)
    return () => clearTimeout(timer)
  }, [count])

  const typing = count < TEXT.length

  return (
    <p className="typed-tagline" aria-label={TEXT}>
      {/* Invisible full copy keeps the height steady while the text types */}
      <span className="typed-sizer" aria-hidden="true">
        {TEXT}
      </span>
      <span className="typed-visible" aria-hidden="true">
        {TEXT.slice(0, count)}
        {typing && <span className="typed-caret" />}
      </span>
    </p>
  )
}

export default TypedTagline