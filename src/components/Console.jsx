import { useEffect, useRef, useState } from 'react'
import { EMAIL, GITHUB, projects } from '../data'

const nodes = {
  net: { x: 60, y: 180, label: 'Internet', title: 'Upstream outage', steps: ['ping 8.8.8.8: request timed out', 'traceroute stops past the gateway', 'Fault is upstream. Escalated to the network team', 'Customer updated by phone'] },
  ont: { x: 180, y: 180, label: 'Fibre ONT', title: 'Red LOS light on the ONT', steps: ['Asked customer which lights are on: LOS is red', 'Checked the fibre patch lead for bends', 'Reseated the connector and power cycled', 'Light level restored'] },
  rtr: { x: 310, y: 180, label: 'Router', title: 'PPPoE session dropped', steps: ['Logged in to the router: WAN is down', 'PPPoE authentication failing', 'Corrected the username and password', 'Session up, public IP assigned'] },
  wifi: { x: 500, y: 62, label: 'Laptop', title: 'Wi-Fi keeps dropping', steps: ['Signal fine, channel congested', 'Moved the router to a clearer channel', 'ipconfig /release then /renew', 'Stable connection confirmed'] },
  voip: { x: 500, y: 180, label: 'VoIP phone', title: 'Phone will not register', steps: ['Phone shows "registration failed"', 'Turned off SIP ALG on the router', 'Rebooted the handset', 'Registered. Test call has two-way audio'] },
  mail: { x: 500, y: 298, label: 'Email', title: 'Email will not send', steps: ['Receiving works, sending fails', 'Outgoing server set to the wrong port', 'Set SMTP to 587 with authentication', 'Test message delivered'] },
}
const links = [['net', 'ont'], ['ont', 'rtr'], ['rtr', 'wifi'], ['rtr', 'voip'], ['rtr', 'mail']]
const chain = ['net', 'ont', 'rtr']

const goto = (id) => { window.location.hash = id }

export default function Console() {
  const [fault, setFault] = useState(null)
  const [fixed, setFixed] = useState(0)
  const [log, setLog] = useState([{ t: 'Everything is up. Click any device to break it, or type help.' }])
  const [input, setInput] = useState('')
  const timers = useRef([])
  const screen = useRef(null)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => { screen.current.scrollTop = screen.current.scrollHeight }, [log])

  const print = (...lines) => setLog((l) => [...l, ...lines].slice(-60))

  const breakNode = (id) => {
    if (fault) return
    const n = nodes[id]
    setFault(id)
    print({ t: `New ticket: ${n.title}`, k: 'bad' })
    timers.current = n.steps.map((s, i) => setTimeout(() => print({ t: s }), 800 * (i + 1)))
    timers.current.push(setTimeout(() => {
      setFault(null)
      setFixed((c) => c + 1)
      print({ t: 'Ticket resolved.', k: 'good' })
    }, 800 * (n.steps.length + 1)))
  }

  // A device is offline if it is the fault, or sits downstream of it.
  const down = (id) => {
    if (!fault) return false
    if (id === fault) return true
    const at = chain.indexOf(fault)
    if (at < 0) return false
    const mine = chain.indexOf(id)
    return mine < 0 || mine > at
  }

  const commands = {
    help: () => 'whoami, projects, lab, ping, ipconfig, journey, contact, github, sudo hire, clear',
    whoami: () => 'Lukholo Mabuto. Technical Support Agent at Axxess. BIT Business Systems, with distinction.',
    projects: () => { goto('projects'); return projects.map((p) => p.repo).join('  ') },
    ping: () => 'Reply from lukholo: bytes=32 time<1ms. He is up.',
    ipconfig: () => 'Location: Gqeberha, South Africa. Gateway: ' + EMAIL,
    journey: () => { goto('journey'); return 'Tracing route...' },
    lab: () => { goto('lab'); return 'Opening the network lab...' },
    contact: () => { goto('contact'); return EMAIL },
    github: () => GITHUB,
    'sudo hire': () => { goto('contact'); return 'Permission granted. Opening contact details.' },
  }

  const run = (e) => {
    e.preventDefault()
    const c = input.trim().toLowerCase()
    setInput('')
    if (!c) return
    if (c === 'clear') return setLog([])
    const out = commands[c]?.() ?? `${c}: command not found. Type help.`
    print({ t: `> ${c}`, k: 'cmd' }, { t: out })
  }

  return (
    <div className="console">
      <div className="console-bar">
        <span>Go on, break something</span>
        <span aria-live="polite">{fault ? '1 open ticket' : `${fixed} ${fixed === 1 ? 'ticket' : 'tickets'} resolved`}</span>
      </div>
      <div className="topology">
        <svg viewBox="0 0 560 360" aria-hidden="true">
          {links.map(([a, b]) => {
            const A = nodes[a], B = nodes[b]
            const mid = (A.x + B.x) / 2
            const d = `M${A.x} ${A.y} C${mid} ${A.y} ${mid} ${B.y} ${B.x} ${B.y}`
            const off = down(b)
            return (
              <g key={b}>
                <path d={d} className={off ? 'cable off' : 'cable'} />
                {!off && <path d={d} className="packets" />}
              </g>
            )
          })}
        </svg>
        {Object.entries(nodes).map(([id, n]) => (
          <button
            key={id}
            type="button"
            className={`node ${fault === id ? 'broken' : down(id) ? 'offline' : ''}`}
            style={{ left: `${(n.x / 560) * 100}%`, top: `${(n.y / 360) * 100}%` }}
            onClick={() => breakNode(id)}
            aria-label={`Break ${n.label}`}
          >
            <i />{n.label}
          </button>
        ))}
      </div>
      <div className="screen" ref={screen} role="log">
        {log.map((l, i) => <p key={i} className={l.k}>{l.t}</p>)}
      </div>
      <form onSubmit={run} className="prompt">
        <span aria-hidden="true">&gt;</span>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="type help" aria-label="Terminal command" autoCapitalize="off" autoComplete="off" spellCheck="false" />
      </form>
    </div>
  )
}
