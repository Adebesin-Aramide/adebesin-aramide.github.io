import { useEffect } from "react"

// Draws each timeline line downward as it scrolls into view, and "lights" the dots it reaches.
// Pass anything that changes the list (filter, show all) in `deps` so it recalculates.
const useTimelineDraw = (listSelector, deps = []) => {
  useEffect(() => {
    const lists = Array.from(document.querySelectorAll(listSelector))
    if (!lists.length) return undefined

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = null

    const update = () => {
      frame = null
      const line = window.innerHeight * 0.7 // the "drawing point" on screen

      lists.forEach((list) => {
        const rect = list.getBoundingClientRect()
        const progress = reduceMotion ? 1 : Math.min(Math.max((line - rect.top) / rect.height, 0), 1)
        list.style.setProperty("--progress", progress.toFixed(4))

        list.querySelectorAll(".news-item").forEach((item) => {
          const top = item.getBoundingClientRect().top
          item.classList.toggle("lit", reduceMotion || top < line)
        })
      })
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listSelector, ...deps])
}

export default useTimelineDraw