// A small but honest network simulator: L2 segments, subnets, gateways,
// static routes, DHCP, DNS and NAT. No React in here.

export const TYPES = {
  pc: { label: 'PC', ports: 1, host: true },
  phone: { label: 'Phone', ports: 1, host: true },
  server: { label: 'Server', ports: 1, host: true },
  switch: { label: 'Switch', ports: 8 },
  router: { label: 'Router', ports: 4 },
  internet: { label: 'Internet', ports: 1 },
}

export const ISP = { ip: '203.0.113.1', mask: '255.255.255.252' }
const PUBLIC = { '8.8.8.8': 'dns.google', '198.51.100.7': 'lukholo.online' }

export const toNum = (ip) => {
  const p = String(ip || '').trim().split('.')
  if (p.length !== 4 || p.some((x) => !/^\d{1,3}$/.test(x) || +x > 255)) return null
  return p.reduce((n, x) => n * 256 + +x, 0)
}
const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.')
const maskBits = (mask) => {
  const n = toNum(mask)
  if (n === null) return null
  const b = n.toString(2).padStart(32, '0')
  return /^1*0*$/.test(b) ? b.replace(/0/g, '').length : null
}
export const sameNet = (a, b, mask) => {
  const [x, y, m] = [toNum(a), toNum(b), toNum(mask)]
  if (x === null || y === null || maskBits(mask) === null) return false
  return ((x & m) >>> 0) === ((y & m) >>> 0)
}

export const byId = (net, id) => net.nodes.find((n) => n.id === id)
export const peers = (net, id) =>
  net.links.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []))

// Every device reachable at layer 2 out of one port. Switches pass frames on.
function segment(net, from, first) {
  if (!peers(net, from).includes(first)) return []
  const found = []
  const seen = new Set([from])
  const queue = [{ id: first, prev: from, path: [from, first] }]
  while (queue.length) {
    const { id, prev, path } = queue.shift()
    const node = byId(net, id)
    if (node.type === 'switch') {
      if (seen.has(id)) continue
      seen.add(id)
      peers(net, id).forEach((p) => p !== prev && !seen.has(p) && queue.push({ id: p, prev: id, path: [...path, p] }))
    } else found.push({ node, port: prev, path })
  }
  return found
}

export function hostConfig(net, host) {
  if (!host.dhcp) return { ip: host.ip, mask: host.mask, gw: host.gw, dns: host.dns }
  const index = net.nodes.filter((n) => TYPES[n.type].host && n.dhcp).indexOf(host)
  for (const { node, port } of segment(net, host.id, peers(net, host.id)[0])) {
    const port_ = node.type === 'router' && node.ifs?.[port]
    const bits = port_ && port_.dhcp ? maskBits(port_.mask) : null
    const base = port_ ? toNum(port_.ip) : null
    if (bits === null || bits > 30 || base === null) continue
    const size = 2 ** (32 - bits)
    const start = base - (base % size)
    const offset = size > 120 ? 100 + index : 2 + (index % (size - 3))
    return { ip: toIp(start + offset), mask: port_.mask, gw: port_.ip, dns: node.dns || '8.8.8.8', leased: true }
  }
  return { ip: `169.254.10.${index + 1}`, mask: '255.255.0.0', gw: '', dns: '', apipa: true }
}

// The layer 3 address a device answers with on a given port.
function addressOn(net, node, port) {
  if (node.type === 'router') return node.ifs?.[port]?.ip
  if (node.type === 'internet') return ISP.ip
  return hostConfig(net, node).ip
}

export function addresses(net, node) {
  if (node.type === 'router') return peers(net, node.id).map((p) => node.ifs?.[p]?.ip).filter(Boolean)
  if (node.type === 'internet') return [ISP.ip, ...Object.keys(PUBLIC)]
  if (node.type === 'switch') return []
  return [hostConfig(net, node).ip].filter(Boolean)
}

const fail = (error, path) => ({ ok: false, error, path })

// Move one packet from a device towards an address.
function forward(net, start, dst, src, nat) {
  let node = start
  const path = [start.id]
  const hops = []
  for (let ttl = 0; ttl < 12; ttl++) {
    if (addresses(net, node).includes(dst)) {
      const back = nat.findLast((n) => n.router === node.id && n.outside === dst)
      if (!back) return { ok: true, node, path, hops, src }
      nat.splice(nat.indexOf(back), 1)
      dst = back.inside
      continue
    }
    let port, nextHop
    if (TYPES[node.type].host) {
      const c = hostConfig(net, node)
      port = peers(net, node.id)[0]
      if (!port) return fail(`${node.name} has no cable plugged in.`, path)
      if (toNum(c.ip) === null || maskBits(c.mask) === null) return fail(`${node.name} needs a valid IP address and subnet mask.`, path)
      if (sameNet(dst, c.ip, c.mask)) nextHop = dst
      else if (!c.gw) return fail(`${node.name}: ${dst} is on another network and no default gateway is set.`, path)
      else if (!sameNet(c.gw, c.ip, c.mask)) return fail(`${node.name}: gateway ${c.gw} is outside its own subnet.`, path)
      else nextHop = c.gw
    } else if (node.type === 'router') {
      const up = peers(net, node.id).map((p) => ({ p, ...node.ifs?.[p] })).filter((i) => toNum(i.ip) !== null && maskBits(i.mask) !== null)
      const direct = up.filter((i) => sameNet(dst, i.ip, i.mask)).sort((a, b) => maskBits(b.mask) - maskBits(a.mask))[0]
      if (direct) [port, nextHop] = [direct.p, dst]
      else {
        const route = (node.routes || [])
          .filter((r) => sameNet(dst, r.net, r.mask))
          .sort((a, b) => maskBits(b.mask) - maskBits(a.mask))[0]
        if (!route) return fail(`${node.name} has no route to ${dst}.`, path)
        const out = up.find((i) => sameNet(route.via, i.ip, i.mask))
        if (!out) return fail(`${node.name}: next hop ${route.via} is not on a connected network.`, path)
        ;[port, nextHop] = [out.p, route.via]
      }
    } else if (sameNet(dst, ISP.ip, ISP.mask)) [port, nextHop] = [peers(net, node.id)[0], dst]
    else return fail(`The internet drops ${dst}. It is not a public address it knows.`, path)

    const seg = segment(net, node.id, port)
    const matches = seg.filter((e) => addressOn(net, e.node, e.port) === nextHop || (e.node.type === 'internet' && PUBLIC[nextHop]))
    if (!matches.length) return fail(`${node.name}: nothing answers for ${nextHop}. Check cables and addresses.`, path)
    if (matches.length > 1) return fail(`IP address conflict: two devices use ${nextHop}.`, path)
    if (node.type === 'router' && seg.some((e) => e.node.type === 'internet')) {
      const outside = node.ifs[port].ip
      if (src !== outside) nat.push({ router: node.id, inside: src, outside })
      src = outside
    }
    path.push(...matches[0].path.slice(1))
    node = matches[0].node
    hops.push(addressOn(net, node, matches[0].port))
  }
  return fail('TTL expired. You have a routing loop.', path)
}

// A ping succeeds only if the request arrives and the reply gets back.
export function ping(net, from, dst) {
  if (toNum(dst) === null) return fail(`${dst || 'That'} is not a valid IP address.`, [from.id])
  if (from.type === 'switch') return fail('A switch has no IP address to ping from.', [from.id])
  const src = from.type === 'router'
    ? (peers(net, from.id).map((p) => from.ifs?.[p]).find((i) => i?.ip) || {}).ip
    : addresses(net, from)[0]
  if (!src) return fail(`${from.name} has no IP address yet.`, [from.id])
  const nat = []
  const there = forward(net, from, dst, src, nat)
  if (!there.ok) return there
  const back = forward(net, there.node, there.src, dst, nat)
  if (!back.ok) return fail(`Request arrived, but the reply was lost. ${back.error}`, there.path)
  return { ok: true, path: there.path, hops: there.hops }
}

export function lookup(net, from, name) {
  const target = String(name).trim().toLowerCase()
  if (toNum(target) !== null) return { ip: target }
  if (from.type !== 'pc' && from.type !== 'phone' && from.type !== 'server') return { error: 'Ping an IP address from this device.' }
  const { dns } = hostConfig(net, from)
  if (!dns) return { error: `${from.name} has no DNS server set.` }
  const reach = ping(net, from, dns)
  if (!reach.ok) return { error: `DNS server ${dns} is unreachable. ${reach.error}` }
  const local = net.nodes.find((n) => n.type === 'server' && n.host === target)
  const owner = net.nodes.find((n) => n.type === 'server' && hostConfig(net, n).ip === dns)
  if (owner && local) return { ip: hostConfig(net, local).ip }
  const pub = Object.keys(PUBLIC).find((ip) => PUBLIC[ip] === target)
  if (pub && (dns === '8.8.8.8' || (owner && ping(net, owner, '8.8.8.8').ok))) return { ip: pub }
  return { error: `${dns} cannot resolve ${target}.` }
}

export function reach(net, fromId, target) {
  const from = byId(net, fromId)
  if (!from) return fail('No such device.', [])
  const found = lookup(net, from, target)
  return found.error ? fail(found.error, [fromId]) : { ...ping(net, from, found.ip), ip: found.ip }
}
