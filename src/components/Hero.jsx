import Console from './Console'
import { highlights, organisations } from '../data'

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div>
        <div className="who">
          <img src="/avatar-face.jpg" alt="Lukholo Mabuto" width="88" height="88" />
          <p><strong>Lukholo Mabuto</strong><br />Technical Support Agent at Axxess</p>
        </div>
        <h1>Hi, come in. Break my network.</h1>
        <p className="lead">Click any device and watch how I fix it. At work I configure routers, chase faults and get people back online, over the phone, by email and by ticket. I also build the software and hardware that make the job easier.</p>
        <ul className="highlights">
          {highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <div className="actions">
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn ghost" href="#lab">Play in the network lab</a>
          <a className="btn ghost" href="#contact">Contact me</a>
        </div>
        <ul className="orgs">
          {organisations.map((o) => (
            <li key={o.name}>
              <img src={o.logo} alt={o.wordmark ? o.name : ''} className={o.wordmark ? 'wordmark' : ''} />
              <div>
                {!o.wordmark && <strong>{o.name}</strong>}
                <span>{o.role}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Console />
    </section>
  )
}
