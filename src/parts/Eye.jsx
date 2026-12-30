import { useEffect, useRef } from 'react'
import { mayFollowCursor } from './movement'

// The eye blinks in CSS, and follows the cursor.
export function Eye() {
  const eye = useRef(null)
  const iris = useRef(null)

  useEffect(() => {
    const look = (toX, toY, reach) => {
      if (!eye.current) return
      const box = eye.current.getBoundingClientRect()
      const dx = toX - (box.left + box.width / 2)
      const dy = toY - (box.top + box.height / 2)
      const far = Math.min(1, Math.hypot(dx, dy) / reach)
      const angle = Math.atan2(dy, dx)
      iris.current.style.transform = `translate(${Math.cos(angle) * far * 20}px, ${Math.sin(angle) * far * 9}px)`
    }

    let frame = null
    const onMove = (e) => {
      if (frame || !mayFollowCursor()) return
      frame = requestAnimationFrame(() => {
        frame = null
        look(e.clientX, e.clientY, 500)
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg className="eye" viewBox="0 0 120 66" aria-hidden="true" ref={eye}>
      <g className="lid">
        <path d="M4 33 C 26 8, 94 8, 116 33 C 94 58, 26 58, 4 33 Z" />
        <g className="iris" ref={iris}>
          <circle className="pupil" cx="60" cy="33" r="12" />
          <circle className="glint" cx="64" cy="29" r="3" />
        </g>
      </g>
    </svg>
  )
}
