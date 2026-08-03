import { useEffect, useState } from 'react'

// A copper "circuit trace" that fills down the left margin as the visitor
// scrolls through the three layers — the connective thread of the page.
export default function TraceLine() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const track = document.getElementById('layer-track')
    if (!track) return

    const onScroll = () => {
      const rect = track.getBoundingClientRect()
      const viewportH = window.innerHeight
      const total = rect.height - viewportH * 0.5
      const scrolled = viewportH * 0.5 - rect.top
      const pct = Math.min(1, Math.max(0, scrolled / total))
      setProgress(pct)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className="hidden md:block fixed left-6 top-0 bottom-0 w-px z-40 pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative h-full w-full bg-slate-dim">
        <div
          className="absolute top-0 left-0 w-full bg-copper transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
        <div
          className="absolute w-2 h-2 -left-[3.5px] rounded-full bg-amber shadow-[0_0_8px_2px_rgba(232,163,61,0.6)] transition-[top] duration-150 ease-out"
          style={{ top: `${progress * 100}%` }}
        />
      </div>
    </div>
  )
}
