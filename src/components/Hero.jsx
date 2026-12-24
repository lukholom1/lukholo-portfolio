import Console from './Console'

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
        <div className="actions">
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn ghost" href="#contact">Contact me</a>
        </div>
      </div>
      <Console />
    </section>
  )
}
