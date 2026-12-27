// Tiny beeps and confetti. Sound is off until the player turns it on.
let audio
export function beep(kind) {
  try {
    audio ||= new AudioContext()
    const notes = { good: [660, 880], win: [523, 659, 784, 1047], bad: [220, 160] }[kind]
    notes.forEach((freq, i) => {
      const o = audio.createOscillator(), g = audio.createGain()
      const t = audio.currentTime + i * 0.09
      o.type = 'triangle'
      o.frequency.value = freq
      g.gain.setValueAtTime(0.08, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
      o.connect(g).connect(audio.destination)
      o.start(t)
      o.stop(t + 0.13)
    })
  } catch { /* no audio available */ }
}

const colours = ['#ffd65a', '#6236e0', '#4be39a', '#ff8087', '#8b7bff']
export const confetti = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  background: colours[i % colours.length],
  animationDelay: `${(i % 9) * 0.05}s`,
  '--drift': `${((i * 53) % 160) - 80}px`,
}))
