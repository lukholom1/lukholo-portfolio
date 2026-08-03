import { useEffect, useState } from 'react'

const LINES = [
  { text: '> BIOS CHECK ........................ PASS', delay: 230 },
  { text: '> CPU INITIALIZATION ................ OK', delay: 150 },
  { text: '> MEMORY TEST ....................... OK', delay: 450 },
  { text: '> STORAGE MOUNT ..................... OK', delay: 150 },
  { text: '> NETWORK STACK ..................... ONLINE', delay: 180 },
  { text: '> FIREWALL .......................... ACTIVE', delay: 160 },
  { text: '> AUTHENTICATION .................... VERIFIED', delay: 180 },
  { text: '> LOADING KERNEL .................... OK', delay: 880 },
  { text: '> LOADING APPLICATION LAYER ......... OK', delay: 180 },
  { text: '> LOADING SYSTEMS MODULE ............ OK', delay: 180 },
  { text: '> LOADING HARDWARE MODULE ........... OK', delay: 180 },
  { text: '> MOUNTING USER PROFILE ............. OK', delay: 220 },
  { text: '', delay: 160 },
  { text: '> SYSTEM STATUS: OPERATIONAL', delay: 220 },
  { text: '> USER: Visitor', delay: 180 },
  { text: '> SESSION INITIALIZED.', delay: 200 },
]

const HOLD_AFTER_MS = 500

export default function BootSequence({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (visibleCount >= LINES.length) {
      const holdTimer = window.setTimeout(() => setExiting(true), HOLD_AFTER_MS)
      return () => window.clearTimeout(holdTimer)
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => c + 1)
    }, LINES[visibleCount].delay)
    return () => window.clearTimeout(timer)
  }, [visibleCount])

  useEffect(() => {
    if (!exiting) return
    const timer = window.setTimeout(onComplete, 260)
    return () => window.clearTimeout(timer)
  }, [exiting, onComplete])

  return (
    <div
      className={`fixed inset-0 z-[200] bg-ink flex items-center justify-center px-6 ${
        exiting ? 'glitching' : ''
      }`}
      style={exiting ? { animationDuration: '260ms' } : undefined}
    >
      <div className="glitch-overlay" style={exiting ? { animationDuration: '260ms' } : { display: 'none' }} aria-hidden="true" />
      <div className="w-full max-w-xl font-mono text-sm text-amber leading-relaxed">
        {LINES.slice(0, visibleCount).map((line, i) => (
          <p key={i} className={line.text === '' ? 'h-4' : ''}>
            {line.text}
          </p>
        ))}
        {visibleCount < LINES.length && (
          <span className="inline-block w-2 h-4 bg-amber animate-pulse align-middle" />
        )}
      </div>
    </div>
  )
}
