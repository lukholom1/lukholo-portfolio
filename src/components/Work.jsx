import { duties } from '../data'

export default function Work() {
  return (
    <section id="work" className="block wrap">
      <h2>What I do all day</h2>
      <p className="sub">Technical Support Agent at Axxess since September 2026.</p>
      <dl className="duties">
        {duties.map(([t, d]) => (
          <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
        ))}
      </dl>
    </section>
  )
}
