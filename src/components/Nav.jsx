import { useEffect, useState } from 'react'

const links = [
  ['work', 'Work'], ['projects', 'Projects'], ['journey', 'Journey'],
  ['skills', 'Skills'], ['certifications', 'Certificates'], ['contact', 'Contact'],
]

// Styled as a patch panel: the port for the section on screen lights up.
export default function Nav() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const onScroll = () => {
      let found = ''
      for (const id of ['top', ...links.map((l) => l[0])]) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) found = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) found = 'contact'
      setCurrent(found)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="nav">
      <nav className="wrap">
        <a href="#top" className="brand">Lukholo Mabuto</a>
        <ul>
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}><i />{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
