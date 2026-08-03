export default function GlitchOverlay({ active }) {
  if (!active) return null
  return <div className="glitch-overlay" aria-hidden="true" />
}
