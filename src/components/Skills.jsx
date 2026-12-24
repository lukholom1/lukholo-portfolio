import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="block wrap">
      <h2>What's in the toolbox</h2>
      <p className="sub">Currently working towards CompTIA A+ and Network+.</p>
      <div className="skills">
        {skills.map(([group, items]) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
