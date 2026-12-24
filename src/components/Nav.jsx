import { pages } from '../pages'

// Styled as a patch panel: the port for the open page lights up.
export default function Nav({ current }) {
  return (
    <header className="nav">
      <nav className="wrap">
        <a href="#home" className="brand">Lukholo Mabuto</a>
        <ul>
          {pages.slice(1).map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={current === id ? 'page' : undefined}><i />{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
