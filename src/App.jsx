import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import Lab from './components/Lab'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Chatbot from './components/Chatbot'
import { pages } from './pages'

const views = { home: Hero, work: Work, projects: Projects, lab: Lab, journey: Journey, skills: Skills, certifications: Certifications, contact: Contact }

// The page lives in the URL hash, so Back, refresh and shared links all work.
const fromHash = () => {
  const id = window.location.hash.slice(1)
  return Object.hasOwn(views, id) ? id : 'home'
}

export default function App() {
  const [page, setPage] = useState(fromHash)

  useEffect(() => {
    const onChange = () => setPage(fromHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const index = pages.findIndex(([id]) => id === page)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = page === 'home' ? 'Lukholo Mabuto, IT support and networking' : `${pages[index][1]} | Lukholo Mabuto`
  }, [page, index])

  const View = views[page]
  const previous = pages[index - 1]
  const next = pages[index + 1]

  return (
    <div className="site">
      <Nav current={page} />
      <main key={page}>
        <View />
      </main>
      <div className="pager wrap">
        {previous && <a className="btn ghost" href={`#${previous[0]}`}>Back: {previous[1]}</a>}
        {next && <a className="btn next" href={`#${next[0]}`}>Next: {next[1]}</a>}
      </div>
      <Chatbot />
    </div>
  )
}
