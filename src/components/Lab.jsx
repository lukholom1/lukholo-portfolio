import { useEffect, useRef, useState } from 'react'
import { TYPES, byId, peers, hostConfig, reach } from '../lab/engine'
import { missions, sandbox, newTicket, ticketGoals, portsFree } from '../lab/missions'
import { beep, confetti } from '../lab/fx'
import '../lab/lab.css'

const KEY = 'network-lab-v1'
const blank = { done: [], xp: 0, tickets: 0, box: null, stars: {}, best: 0, sound: false }
const SHIFT = 300
const PATIENCE = 90
const load = () => {
  try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY)) } }
  catch { return { ...blank } }
}
const ranks = [[0, 'Cable runner'], [150, 'Help desk'], [500, 'Field tech'], [1100, 'Network admin'], [2000, 'Packet wizard']]
const W = 800, H = 480
const at = (n) => ({ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` })

function Field({ label, value, onChange, disabled }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value || ''} disabled={disabled} onChange={(e) => onChange(e.target.value.trim())} inputMode="decimal" spellCheck="false" autoComplete="off" />
    </label>
  )
}

export default function Lab() {
  const [progress, setProgress] = useState(load)
  const [mode, setMode] = useState(() => {
    const next = missions.findIndex((m) => !load().done.includes(m.id))
    return { kind: 'mission', i: Math.max(0, next) }
  })
  const [net, setNet] = useState(() => missions[mode.i].build())
  const [tool, setTool] = useState('move')
  const [sel, setSel] = useState(null)
  const [wire, setWire] = useState(null)
  const [log, setLog] = useState([])
  const [target, setTarget] = useState('')
  const [hint, setHint] = useState(false)
  const [packet, setPacket] = useState(null)
  const [solved, setSolved] = useState(false)
  const [shift, setShift] = useState(null)
  const [party, setParty] = useState(0)
  const began = useRef(0)
  const drag = useRef(null)
  const floor = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(progress)) } catch { /* private window */ }
  }, [progress])

  useEffect(() => {
    if (!packet || packet.step >= packet.path.length - 1) {
      const t = setTimeout(() => setPacket(null), 500)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setPacket((p) => p && { ...p, step: p.step + 1 }), 320)
    return () => clearTimeout(t)
  }, [packet])

  const sound = (kind) => progress.sound && beep(kind)

  const mission = mode.kind === 'mission' ? missions[mode.i] : null
  const goals = mission ? mission.goals : mode.kind === 'ticket' || mode.kind === 'shift' ? ticketGoals : []
  const say = (text, k) => setLog((l) => [{ text, k }, ...l].slice(0, 40))

  const start = (next) => {
    let fresh
    if (next.kind === 'mission') fresh = missions[next.i].build()
    else if (next.kind === 'ticket') {
      const t = newTicket(progress.tickets)
      fresh = t.net
      next = { ...next, notes: t.notes }
    } else if (next.kind === 'shift') fresh = newTicket(-2).net
    else fresh = progress.box || sandbox()
    began.current = Date.now()
    setShift(null); setParty(0)
    setMode(next); setNet(fresh); setSel(null); setWire(null); setLog([]); setHint(false); setPacket(null); setSolved(false); setTarget(''); setTool('move')
  }

  // A fresh broken office for the next caller in a shift.
  const nextCall = (closed) => {
    const t = newTicket(closed >= 3 ? 2 : 0)
    setNet(t.net); setSel(null); setWire(null); setPacket(null); setTarget(''); setTool('move')
    return { note: t.notes, clues: t.clues, asked: 0, patience: PATIENCE }
  }
  const startShift = () => {
    setLog([]); setSolved(false)
    setShift({ running: true, left: SHIFT, score: 0, streak: 0, closed: 0, lost: 0, ...nextCall(0) })
    say('Your shift has started. The phone is ringing.')
  }
  const endShift = (s) => {
    setShift({ ...s, running: false, left: 0 })
    setProgress((p) => ({ ...p, best: Math.max(p.best, s.score), xp: p.xp + Math.round(s.score / 10) }))
    say(`Shift over. ${s.closed} closed, ${s.lost} lost, ${s.score} points.`, 'good')
  }
  const hangUp = (why) => {
    sound('bad')
    say(why, 'bad')
    setShift((s) => ({ ...s, streak: 0, lost: s.lost + 1, ...nextCall(s.closed) }))
  }

  useEffect(() => {
    if (!shift?.running) return
    const t = setTimeout(() => {
      if (shift.left <= 1) endShift(shift)
      else if (shift.patience <= 1) { setShift({ ...shift, left: shift.left - 1 }); hangUp('The caller ran out of patience and hung up.') }
      else setShift({ ...shift, left: shift.left - 1, patience: shift.patience - 1 })
    }, 1000)
    return () => clearTimeout(t)
  }, [shift]) // eslint-disable-line react-hooks/exhaustive-deps

  // Every edit goes through here so goals are checked the moment something changes.
  const change = (edit) => {
    const next = structuredClone(net)
    edit(next)
    setNet(next)
    if (mode.kind === 'sandbox') setProgress((p) => ({ ...p, box: next }))
    if (mode.kind === 'shift') {
      if (!shift?.running || !goals.every((g) => g.test(next))) return
      const points = 100 + shift.patience + shift.streak * 25
      sound('good'); setParty((n) => n + 1)
      say(`Fixed. +${points} points${shift.streak ? `, streak ×${shift.streak + 1}` : ''}. Next caller.`, 'good')
      setProgress((p) => ({ ...p, tickets: p.tickets + 1 }))
      setShift({ ...shift, score: shift.score + points, streak: shift.streak + 1, closed: shift.closed + 1, ...nextCall(shift.closed + 1) })
      return
    }
    if (solved || !goals.length || !goals.every((g) => g.test(next))) return
    setSolved(true); sound('win'); setParty((n) => n + 1)
    if (mission) {
      const seconds = Math.round((Date.now() - began.current) / 1000)
      const stars = hint ? 1 : seconds <= 90 ? 3 : 2
      const again = progress.done.includes(mission.id)
      const xp = again ? 0 : hint ? mission.xp / 2 : mission.xp
      setProgress((p) => ({ ...p, done: again ? p.done : [...p.done, mission.id], xp: p.xp + xp, stars: { ...p.stars, [mission.id]: Math.max(stars, p.stars[mission.id] || 0) } }))
      say(`Level cleared in ${seconds}s. ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${xp ? ` +${xp} XP` : ''}`, 'good')
    } else {
      const xp = 60 * mode.notes.length
      setProgress((p) => ({ ...p, tickets: p.tickets + 1, xp: p.xp + xp }))
      say(`Ticket closed. +${xp} XP`, 'good')
    }
  }
  const edit = (id, values) => change((n) => Object.assign(byId(n, id), values))

  const add = (type) => change((n) => {
    let num = 1
    const label = TYPES[type].label
    while (n.nodes.some((d) => d.name === `${label}-${num}`)) num++
    const id = `${type}${Date.now().toString(36)}`
    const spot = n.nodes.length
    const node = { id, type, name: type === 'internet' ? 'Internet' : `${label}-${num}`, x: 100 + (spot % 5) * 150, y: 80 + (Math.floor(spot / 5) % 4) * 105 }
    if (TYPES[type].host) Object.assign(node, { dhcp: false, ip: '', mask: '', gw: '', dns: '' })
    if (type === 'router') Object.assign(node, { ifs: {}, routes: [], dns: '' })
    n.nodes.push(node)
    setSel(id)
  })

  const remove = (id) => {
    setSel(null)
    change((n) => {
      n.nodes = n.nodes.filter((d) => d.id !== id)
      n.links = n.links.filter((l) => !l.includes(id))
    })
  }
  const unplug = (a, b) => change((n) => { n.links = n.links.filter((l) => !(l.includes(a) && l.includes(b))) })

  const tap = (node) => {
    if (tool === 'delete') return remove(node.id)
    if (tool !== 'cable') return setSel(node.id)
    if (!wire) return setWire(node.id)
    setWire(null)
    if (wire === node.id) return
    const a = byId(net, wire)
    if (!a) return
    if (peers(net, a.id).includes(node.id)) return say('Those two are already cabled.', 'bad')
    const full = [a, node].find((d) => portsFree(net, d, TYPES[d.type].ports) < 1)
    if (full) return say(`${full.name} has no free port.`, 'bad')
    change((n) => { n.links.push([a.id, node.id]) })
  }

  const move = (e) => {
    if (!drag.current) return
    const r = floor.current.getBoundingClientRect()
    const x = Math.round(Math.min(W - 40, Math.max(40, ((e.clientX - r.left) / r.width) * W)))
    const y = Math.round(Math.min(H - 35, Math.max(35, ((e.clientY - r.top) / r.height) * H)))
    const id = drag.current
    setNet((n) => ({ ...n, nodes: n.nodes.map((d) => (d.id === id ? { ...d, x, y } : d)) }))
  }
  const drop = () => {
    if (drag.current && mode.kind === 'sandbox') setProgress((p) => ({ ...p, box: net }))
    drag.current = null
  }

  const send = (kind) => {
    if (!sel || !target) return
    const from = byId(net, sel)
    const r = reach(net, sel, target)
    const path = r.ok ? [...r.path, ...r.path.slice(0, -1).reverse()] : r.path || []
    setPacket(path.length > 1 ? { path, step: 0, ok: r.ok } : null)
    sound(r.ok ? 'good' : 'bad')
    if (!r.ok) return say(`${from.name} ${kind} ${target}: ${r.error}`, 'bad')
    if (kind === 'ping') say(`${from.name}: reply from ${r.ip}, ${r.hops.length} hop${r.hops.length === 1 ? '' : 's'}`, 'good')
    else say(`${from.name} trace to ${target}: ${r.hops.map((h, i) => `${i + 1}. ${h}`).join('  ')}`, 'good')
  }

  const node = sel && byId(net, sel)
  const rank = ranks.findLast(([min]) => progress.xp >= min)[1]
  const dot = packet && byId(net, packet.path[packet.step])
  const cfg = node && TYPES[node.type].host ? hostConfig(net, node) : null

  return (
    <section className="block wrap lab">
      <h2>Network lab</h2>
      <p className="sub">Build it, cable it, address it, ping it. Real subnet, gateway, DHCP, routing, NAT and DNS rules apply.</p>

      <div className="score">
        <strong>{rank}</strong>
        <span>{progress.xp} XP</span>
        <span>{progress.done.length} of {missions.length} levels</span>
        <span>{progress.tickets} tickets closed</span>
        <span>Best shift: {progress.best}</span>
        <label className="check"><input type="checkbox" checked={progress.sound} onChange={(e) => { setProgress((p) => ({ ...p, sound: e.target.checked })); if (e.target.checked) beep('good') }} />Sound</label>
        {(progress.xp > 0 || progress.box) && <button type="button" onClick={() => window.confirm('Erase your lab progress?') && setProgress({ ...blank })}>Reset progress</button>}
      </div>

      <div className="levels">
        {missions.map((m, i) => (
          <button type="button" key={m.id} aria-pressed={mode.kind === 'mission' && mode.i === i} className={progress.done.includes(m.id) ? 'cleared' : ''} onClick={() => start({ kind: 'mission', i })}>
            {i + 1}. {m.title}
            {progress.stars[m.id] && <em aria-label={`${progress.stars[m.id]} of 3 stars`}> {'★'.repeat(progress.stars[m.id])}</em>}
          </button>
        ))}
        <button type="button" className="shift-tab" aria-pressed={mode.kind === 'shift'} onClick={() => start({ kind: 'shift' })}>On-call shift</button>
        <button type="button" aria-pressed={mode.kind === 'ticket'} onClick={() => start({ kind: 'ticket' })}>Endless tickets</button>
        <button type="button" aria-pressed={mode.kind === 'sandbox'} onClick={() => start({ kind: 'sandbox' })}>Sandbox</button>
      </div>

      <div className="brief">
        <div>
          {mission && <p>{mission.brief}</p>}
          {mode.kind === 'ticket' && <><p>The office was working yesterday. Find what broke:</p>{mode.notes.map((t) => <p key={t}>{t}</p>)}</>}
          {mode.kind === 'shift' && !shift && <p>Five minutes on the phones. Fix each caller's office before their patience runs out. Faster fixes and unbroken streaks score more.</p>}
          {mode.kind === 'shift' && shift && !shift.running && <p><strong>Shift over: {shift.score} points.</strong> {shift.closed} closed, {shift.lost} lost. {shift.score > 0 && shift.score >= progress.best ? 'That is your best shift.' : `Your best is ${progress.best}.`}</p>}
          {mode.kind === 'shift' && shift?.running && (
            <>
              <div className="hud">
                <span>Time {Math.floor(shift.left / 60)}:{String(shift.left % 60).padStart(2, '0')}</span>
                <span>Score {shift.score}</span>
                <span>Streak {shift.streak}</span>
              </div>
              <label className="patience">Caller patience
                <meter min="0" max={PATIENCE} low="30" high="60" optimum={PATIENCE} value={shift.patience} />
              </label>
              {shift.note.map((t) => <p key={t}>{t}</p>)}
              {shift.clues.slice(0, shift.asked).map((c) => <p key={c} className="clue">Caller: “{c}”</p>)}
            </>
          )}
          {mode.kind === 'sandbox' && <p>Your own network. Add anything, it saves in this browser. Public addresses to try: 8.8.8.8 and lukholo.online. Give a router's Internet port 203.0.113.2, mask 255.255.255.252.</p>}
          {hint && mission && <p className="hint">{mission.hint}</p>}
        </div>
        {goals.length > 0 && (mode.kind !== 'shift' || shift?.running) && (
          <ul className="goals">
            {goals.map((g) => { const met = g.test(net); return <li key={g.label} className={met ? 'met' : ''}>{met ? '✓' : '○'} {g.label}</li> })}
          </ul>
        )}
        <div className="brief-actions">
          {mission && !hint && <button type="button" onClick={() => setHint(true)}>Hint (half XP)</button>}
          {mode.kind === 'shift' && !shift?.running && <button type="button" className="go" onClick={startShift}>{shift ? 'Start another shift' : 'Start shift'}</button>}
          {mode.kind === 'shift' && shift?.running && (
            <>
              <button type="button" disabled={shift.asked >= shift.clues.length} onClick={() => setShift({ ...shift, asked: shift.asked + 1, patience: Math.max(1, shift.patience - 10) })}>Ask the caller (-10s patience)</button>
              <button type="button" onClick={() => hangUp('You escalated the ticket. Streak lost.')}>Escalate</button>
            </>
          )}
          {(mode.kind === 'mission' || mode.kind === 'ticket') && <button type="button" onClick={() => start(mode.kind === 'mission' ? mode : { kind: 'ticket' })}>{mode.kind === 'ticket' ? 'New ticket' : 'Restart level'}</button>}
          {mode.kind === 'sandbox' && <button type="button" onClick={() => { setSel(null); change((n) => { n.nodes = []; n.links = [] }) }}>Clear all</button>}
          {solved && mission && mode.i < missions.length - 1 && <button type="button" className="go" onClick={() => start({ kind: 'mission', i: mode.i + 1 })}>Next level</button>}
        </div>
      </div>

      {party > 0 && <div className="confetti" key={party} aria-hidden="true">{confetti.map((style, i) => <i key={i} style={style} />)}</div>}

      <div className="tools">
        {[['move', 'Select and move'], ['cable', 'Cable'], ['delete', 'Delete']].map(([id, label]) => (
          <button type="button" key={id} aria-pressed={tool === id} onClick={() => { setTool(id); setWire(null) }}>{label}</button>
        ))}
        <span>Add:</span>
        {Object.entries(TYPES).map(([type, t]) => (
          <button type="button" key={type} disabled={type === 'internet' && net.nodes.some((n) => n.type === 'internet')} onClick={() => add(type)}>{t.label}</button>
        ))}
      </div>

      <div className="bench-area">
        <div className="floor-scroll">
          <div className="floor" ref={floor} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}>
            <svg viewBox={`0 0 ${W} ${H}`}>
              {net.links.map(([a, b]) => {
                const A = byId(net, a), B = byId(net, b)
                return (
                  <g key={a + b} onClick={() => tool === 'delete' && unplug(a, b)} className={tool === 'delete' ? 'cuttable' : ''}>
                    <line className="hit" x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
                    <line className="lan" x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
                  </g>
                )
              })}
            </svg>
            {!net.nodes.length && <p className="empty">Add a device from the bar above.</p>}
            {net.nodes.map((d) => (
              <button
                type="button"
                key={d.id}
                className={`dev ${d.type} ${sel === d.id ? 'sel' : ''} ${wire === d.id ? 'wiring' : ''}`}
                style={at(d)}
                onPointerDown={(e) => { if (tool === 'move') { drag.current = d.id; e.target.releasePointerCapture?.(e.pointerId) } }}
                onClick={() => tap(d)}
              >
                <b>{d.name}</b>
                <small>{TYPES[d.type].host ? hostConfig(net, d).ip || 'no address' : TYPES[d.type].label}</small>
              </button>
            ))}
            {dot && <i className={`packet ${packet.ok ? '' : 'lost'}`} style={at(dot)} />}
          </div>
        </div>

        <aside className="panel">
          {!node && <p>Select a device to configure it and send pings.{wire && ' Now click the second device.'}</p>}
          {node && (
            <>
              <h3>{node.name}</h3>
              {cfg && (
                <>
                  <label className="check"><input type="checkbox" checked={!!node.dhcp} onChange={(e) => edit(node.id, { dhcp: e.target.checked })} />Get address by DHCP</label>
                  <Field label="IP address" value={cfg.ip} disabled={node.dhcp} onChange={(v) => edit(node.id, { ip: v })} />
                  <Field label="Subnet mask" value={cfg.mask} disabled={node.dhcp} onChange={(v) => edit(node.id, { mask: v })} />
                  <Field label="Default gateway" value={cfg.gw} disabled={node.dhcp} onChange={(v) => edit(node.id, { gw: v })} />
                  <Field label="DNS server" value={cfg.dns} disabled={node.dhcp} onChange={(v) => edit(node.id, { dns: v })} />
                  {cfg.apipa && <p className="warn">No DHCP server answered, so it gave itself a 169.254 address.</p>}
                  {node.type === 'server' && <label className="field"><span>Local DNS name</span><input value={node.host || ''} placeholder="intranet.local" onChange={(e) => edit(node.id, { host: e.target.value.trim().toLowerCase() })} /></label>}
                </>
              )}
              {node.type === 'router' && (
                <>
                  {!peers(net, node.id).length && <p>Cable something in to configure its port.</p>}
                  {peers(net, node.id).map((p) => {
                    const i = node.ifs[p] || {}
                    const set = (v) => change((n) => { const r = byId(n, node.id); r.ifs[p] = { ip: '', mask: '', dhcp: false, ...r.ifs[p], ...v } })
                    return (
                      <fieldset key={p}>
                        <legend>Port to {byId(net, p).name}</legend>
                        <Field label="IP address" value={i.ip} onChange={(v) => set({ ip: v })} />
                        <Field label="Subnet mask" value={i.mask} onChange={(v) => set({ mask: v })} />
                        <label className="check"><input type="checkbox" checked={!!i.dhcp} onChange={(e) => set({ dhcp: e.target.checked })} />DHCP server</label>
                      </fieldset>
                    )
                  })}
                  <Field label="DNS handed out by DHCP" value={node.dns} onChange={(v) => edit(node.id, { dns: v })} />
                  <fieldset>
                    <legend>Static routes</legend>
                    {node.routes.map((r, k) => (
                      <div className="route" key={k}>
                        {['net', 'mask', 'via'].map((f) => (
                          <Field key={f} label={{ net: 'Network', mask: 'Mask', via: 'Via' }[f]} value={r[f]} onChange={(v) => change((n) => { byId(n, node.id).routes[k][f] = v })} />
                        ))}
                        <button type="button" onClick={() => change((n) => { byId(n, node.id).routes.splice(k, 1) })}>Remove route</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => change((n) => { byId(n, node.id).routes.push({ net: '', mask: '', via: '' }) })}>Add route</button>
                  </fieldset>
                </>
              )}
              {node.type === 'switch' && <p>A switch passes traffic between everything plugged into it. No settings needed.</p>}
              {node.type === 'internet' && <p>The ISP side is 203.0.113.1. It gives you 203.0.113.2 with mask 255.255.255.252.</p>}
              {node.type !== 'switch' && (
                <form className="ping" onSubmit={(e) => { e.preventDefault(); send('ping') }}>
                  <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="IP or name" aria-label="Ping target" autoCapitalize="off" autoComplete="off" spellCheck="false" />
                  <button type="submit">Ping</button>
                  <button type="button" onClick={() => send('tracert')}>Trace</button>
                </form>
              )}
              <div className="panel-actions">
                {peers(net, node.id).map((p) => <button type="button" key={p} onClick={() => unplug(node.id, p)}>Unplug {byId(net, p).name}</button>)}
                <button type="button" onClick={() => remove(node.id)}>Delete device</button>
              </div>
            </>
          )}
        </aside>
      </div>

      <div className="lab-log" role="log">
        {!log.length && <p>Ping results show up here.</p>}
        {log.map((l, i) => <p key={log.length - i} className={l.k}>{l.text}</p>)}
      </div>
    </section>
  )
}
