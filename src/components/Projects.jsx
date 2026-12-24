import { projects, bench, GITHUB } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="block wrap">
      <h2>Projects, racked</h2>
      <p className="sub">A green light means the code is public. Amber means the repository is private.</p>
      <div className="rack">
        {projects.map((p) => {
          const Tag = p.private ? 'div' : 'a'
          const link = p.private ? {} : { href: `${GITHUB}/${p.repo}`, target: '_blank', rel: 'noreferrer' }
          return (
            <Tag key={p.repo} className={`unit ${p.private ? 'locked' : ''}`} {...link}>
              <i className="led" />
              <div className="unit-name">
                <h3>{p.name}</h3>
                <code>{p.repo}</code>
              </div>
              <p>{p.text}</p>
              <div className="unit-meta">
                <span>{p.lang}</span>
                <span>Updated {p.updated}</span>
                <b>{p.private ? 'Private' : 'Open on GitHub'}</b>
              </div>
            </Tag>
          )
        })}
      </div>

      <h3 className="bench-title">On the workbench</h3>
      <div className="bench">
        {bench.map(([t, d]) => (
          <article key={t}><h4>{t}</h4><p>{d}</p></article>
        ))}
      </div>
    </section>
  )
}
