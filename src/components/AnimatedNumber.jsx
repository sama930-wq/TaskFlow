import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../utils/taskHelpers'

// Counts smoothly from the previous value to the new one.
function AnimatedNumber({ value, duration = 650 }) {
  const [display, setDisplay] = useState(0)
  const fromRef = useRef(0)

  useEffect(() => {
    if (prefersReducedMotion()) { fromRef.current = value; return undefined }
    const from = fromRef.current
    const start = performance.now()
    let frame
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(from + (value - from) * eased)
      fromRef.current = current
      setDisplay(current)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  return <>{prefersReducedMotion() ? value : display}</>
}
export default AnimatedNumber
