import { hostConfig, reach, byId, peers } from './engine.js'

const M24 = '255.255.255.0'
const host = (type, id, name, x, y, extra = {}) => ({ type, id, name, x, y, dhcp: false, ip: '', mask: '', gw: '', dns: '', ...extra })
const fixed = (ip, gw = '', dns = '') => ({ ip, mask: M24, gw, dns })
const router = (id, name, x, y, ifs = {}, routes = [], dns = '') => ({ type: 'router', id, name, x, y, ifs, routes, dns })
const box = (type, id, name, x, y) => ({ type, id, name, x, y })
const port = (ip, dhcp = false, mask = M24) => ({ ip, mask, dhcp })
const WAN = port('203.0.113.2', false, '255.255.255.252')
const DEFAULT = { net: '0.0.0.0', mask: '0.0.0.0', via: '203.0.113.1' }

const ok = (from, to) => (n) => reach(n, from, to).ok
const goal = (label, test) => ({ label, test })
const leased = (id) => (n) => !!byId(n, id)?.dhcp && !!hostConfig(n, byId(n, id)).leased

export const missions = [
  {
    id: 'first', title: 'First contact', xp: 50,
    brief: 'Two PCs, no cable, no addresses. Make them talk.',
    hint: 'Choose Cable, click one PC then the other. Give them 192.168.1.10 and 192.168.1.11 with mask 255.255.255.0.',
    build: () => ({ nodes: [host('pc', 'a', 'PC-A', 200, 240), host('pc', 'b', 'PC-B', 600, 240)], links: [] }),
    goals: [goal('PC-A can ping PC-B', (n) => { const b = byId(n, 'b'); return !!b && reach(n, 'a', hostConfig(n, b).ip).ok })],
  },
  {
    id: 'mask', title: 'Same switch, different worlds', xp: 80,
    brief: 'Three PCs share a switch, but Reception cannot reach the others.',
    hint: 'Compare the third number of each IP address. With a /24 mask it has to match.',
    build: () => ({
      nodes: [box('switch', 's', 'Switch', 400, 230), host('pc', 'a', 'Reception', 160, 110, fixed('192.168.2.10')), host('pc', 'b', 'Accounts', 640, 110, fixed('192.168.1.11')), host('pc', 'c', 'Manager', 400, 400, fixed('192.168.1.12'))],
      links: [['s', 'a'], ['s', 'b'], ['s', 'c']],
    }),
    goals: [goal('Reception can ping 192.168.1.11', ok('a', '192.168.1.11')), goal('Reception can ping 192.168.1.12', ok('a', '192.168.1.12'))],
  },
  {
    id: 'dhcp', title: 'Stop typing addresses', xp: 100,
    brief: 'The office wants addresses handed out automatically. Set up DHCP on the router.',
    hint: 'Router: set the Switch port to 192.168.10.1 and tick DHCP server. Then tick DHCP on both PCs.',
    build: () => ({
      nodes: [router('r', 'Router', 400, 90), box('switch', 's', 'Switch', 400, 240), host('pc', 'a', 'PC-A', 220, 390), host('pc', 'b', 'PC-B', 580, 390)],
      links: [['r', 's'], ['s', 'a'], ['s', 'b']],
    }),
    goals: [goal('PC-A gets a lease', leased('a')), goal('PC-B gets a lease', leased('b'))],
  },
  {
    id: 'gateway', title: 'Across the router', xp: 120,
    brief: 'Sales and IT are on separate networks. Route between them.',
    hint: 'Each router port needs an address inside that network. Each PC needs that address as its gateway.',
    build: () => ({
      nodes: [router('r', 'Router', 400, 220), host('pc', 'a', 'Sales-PC', 150, 220, fixed('10.0.1.10')), host('pc', 'b', 'IT-PC', 650, 220, fixed('10.0.2.10'))],
      links: [['r', 'a'], ['r', 'b']],
    }),
    goals: [goal('Sales-PC can ping 10.0.2.10', ok('a', '10.0.2.10'))],
  },
  {
    id: 'online', title: 'Get them online', xp: 150,
    brief: 'The ISP gave you 203.0.113.2, mask 255.255.255.252. Their gateway is 203.0.113.1.',
    hint: 'Set the Internet port on the router, then add a route: network 0.0.0.0, mask 0.0.0.0, via 203.0.113.1.',
    build: () => ({
      nodes: [box('internet', 'i', 'Internet', 680, 90), router('r', 'Router', 450, 90, { s: port('192.168.1.1', true) }), box('switch', 's', 'Switch', 300, 250), host('pc', 'a', 'PC-A', 160, 400, { dhcp: true }), host('pc', 'b', 'PC-B', 440, 400, { dhcp: true })],
      links: [['r', 'i'], ['r', 's'], ['s', 'a'], ['s', 'b']],
    }),
    goals: [goal('PC-A can ping 8.8.8.8', ok('a', '8.8.8.8')), goal('PC-B can ping 8.8.8.8', ok('b', '8.8.8.8'))],
  },
  {
    id: 'dns', title: "It's always DNS", xp: 150,
    brief: '"The internet is down!" It is not. Pinging 8.8.8.8 works. Names do not.',
    hint: 'Check which DNS server DHCP is handing out. That setting lives on the router.',
    build: () => ({
      nodes: [box('internet', 'i', 'Internet', 680, 120), router('r', 'Router', 440, 120, { i: WAN, a: port('192.168.1.1', true) }, [DEFAULT], '192.168.1.250'), host('pc', 'a', 'PC-A', 180, 300, { dhcp: true })],
      links: [['r', 'i'], ['r', 'a']],
    }),
    goals: [goal('PC-A can ping lukholo.online', ok('a', 'lukholo.online'))],
  },
  {
    id: 'voip', title: 'The phones are dead', xp: 180,
    brief: 'The desk phone cannot reach the PBX. Voice lives on 192.168.20.0, the PBX on 192.168.30.0.',
    hint: 'Look at the phone lease, the DHCP tick on the router and the PBX gateway. More than one thing is wrong.',
    build: () => ({
      nodes: [router('r', 'Router', 400, 110, { s: port('192.168.20.1'), p: port('192.168.30.1') }), box('switch', 's', 'Voice-SW', 250, 260), host('phone', 'h', 'Desk-Phone', 140, 400, { dhcp: true }), host('server', 'p', 'PBX', 630, 300, fixed('192.168.30.5', '192.168.20.1'))],
      links: [['r', 's'], ['s', 'h'], ['r', 'p']],
    }),
    goals: [goal('Desk-Phone gets a lease', leased('h')), goal('Desk-Phone can ping the PBX at 192.168.30.5', ok('h', '192.168.30.5'))],
  },
  {
    id: 'static', title: 'Branch office', xp: 250,
    brief: 'Two sites joined by a link on 10.0.0.0/30. Neither router knows about the other side.',
    hint: 'HQ needs a route to 192.168.2.0 via 10.0.0.2. Branch needs one to 192.168.1.0 via 10.0.0.1.',
    build: () => ({
      nodes: [router('r1', 'HQ', 280, 140, { a: port('192.168.1.1'), r2: port('10.0.0.1', false, '255.255.255.252') }), router('r2', 'Branch', 520, 140, { b: port('192.168.2.1'), r1: port('10.0.0.2', false, '255.255.255.252') }), host('pc', 'a', 'HQ-PC', 160, 360, fixed('192.168.1.10', '192.168.1.1')), host('pc', 'b', 'Branch-PC', 640, 360, fixed('192.168.2.10', '192.168.2.1'))],
      links: [['r1', 'r2'], ['r1', 'a'], ['r2', 'b']],
    }),
    goals: [goal('HQ-PC can ping 192.168.2.10', ok('a', '192.168.2.10'))],
  },
]

export const sandbox = () => ({ nodes: [], links: [] })

// Endless mode: a healthy office with random things broken.
const office = () => ({
  nodes: [
    box('internet', 'i', 'Internet', 690, 80),
    router('r', 'Router', 470, 80, { i: WAN, s: port('192.168.1.1', true), p: port('192.168.30.1') }, [{ ...DEFAULT }], '8.8.8.8'),
    box('switch', 's', 'Switch', 310, 220),
    host('pc', 'a', 'Reception', 110, 380, { dhcp: true }),
    host('pc', 'b', 'Accounts', 300, 400, fixed('192.168.1.20', '192.168.1.1', '8.8.8.8')),
    host('phone', 'h', 'Desk-Phone', 500, 380, { dhcp: true }),
    host('server', 'p', 'PBX', 680, 260, fixed('192.168.30.5', '192.168.30.1')),
  ],
  links: [['r', 'i'], ['r', 's'], ['r', 'p'], ['s', 'a'], ['s', 'b'], ['s', 'h']],
})

export const ticketGoals = [
  goal('Reception can ping lukholo.online', ok('a', 'lukholo.online')),
  goal('Accounts can ping lukholo.online', ok('b', 'lukholo.online')),
  goal('Desk-Phone can ping the PBX at 192.168.30.5', ok('h', '192.168.30.5')),
]

const unplug = (n, id) => { n.links = n.links.filter((l) => !l.includes(id)) }
const unplugLink = (n, x, y) => { n.links = n.links.filter((l) => !(l.includes(x) && l.includes(y))) }
export const faults = [
  ['"Reception has nothing since the cleaners came."', (n) => unplug(n, 'a'), 'No lights at all where the cable goes into my computer.'],
  ['"Accounts was setting up their own PC again."', (n) => { byId(n, 'b').gw = '192.168.1.254' }, 'I can print to the desk next to me, but nothing outside the office works.'],
  ['"Someone fiddled with the settings in Accounts."', (n) => { byId(n, 'b').mask = '255.255.255.252' }, 'I changed the subnet thing. Was I not supposed to?'],
  ['"Accounts drops off whenever the phone is on."', (n) => { byId(n, 'b').ip = '192.168.1.101' }, 'Windows popped up something about an address conflict.'],
  ['"Nobody new can get an address."', (n) => { byId(n, 'r').ifs.s.dhcp = false }, 'My computer shows an address starting with 169.254.'],
  ['"The whole office lost internet after a reboot."', (n) => { byId(n, 'r').routes = [] }, 'The router rebooted. Inside the office is fine, outside is dead.'],
  ['"Websites will not open, but the tech says the line is fine."', (n) => { byId(n, 'r').dns = '192.168.1.9'; byId(n, 'b').dns = '192.168.1.9' }, 'A tech got 8.8.8.8 to reply, but lukholo.online will not.'],
  ['"Calls stopped working this morning."', (n) => { byId(n, 'p').gw = '192.168.3.1' }, 'Only the phone system is affected. The PBX settings were touched.'],
  ['"Nothing works for anyone!"', (n) => unplugLink(n, 'r', 's'), 'The cable between the switch and the router is hanging loose.'],
  ['"The phone system is completely silent."', (n) => unplug(n, 'p'), 'Someone moved the PBX server to tidy up.'],
  ['"Reception was set up by hand and now nothing works."', (n) => Object.assign(byId(n, 'a'), { dhcp: false, ip: '192.168.10.5', mask: M24, gw: '192.168.10.1', dns: '8.8.8.8' }), 'My nephew typed in the network settings. Should they be automatic?'],
  ['"The desk phone says it cannot register."', (n) => Object.assign(byId(n, 'h'), { dhcp: false, ip: '192.168.1.20', mask: M24, gw: '192.168.1.1', dns: '8.8.8.8' }), 'Somebody gave the phone a fixed address, the same as another device.'],
  ['"The provider swapped our router config."', (n) => { byId(n, 'r').ifs.i.ip = '203.0.113.9' }, 'The provider says our router is not answering on the address they gave us.'],
]

export function newTicket(level, random = Math.random) {
  const net = office()
  const pool = [...faults]
  const notes = []
  const clues = []
  const count = Math.max(0, Math.min(1 + Math.floor(level / 2), 4))
  while (notes.length < count) {
    const [note, apply, clue] = pool.splice(Math.floor(random() * pool.length), 1)[0]
    apply(net)
    notes.push(note)
    clues.push(clue)
  }
  return { net, notes, clues }
}

export const portsFree = (net, node, max) => max - peers(net, node.id).length
