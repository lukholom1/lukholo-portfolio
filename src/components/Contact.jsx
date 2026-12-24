import { EMAIL, LINKEDIN, GITHUB } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Open a ticket with me</h2>
        <p>IT roles, freelance work or a hardware problem nobody else wants. I'm in Gqeberha, South Africa.</p>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="actions">
          <a className="btn dark" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn dark" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <small>© {new Date().getFullYear()} Lukholo Mabuto</small>
      </div>
    </section>
  )
}
