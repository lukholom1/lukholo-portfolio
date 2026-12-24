import { useState } from 'react'
import { hops, photos } from '../data'

export default function Journey() {
  const [open, setOpen] = useState(hops.length - 1)
  return (
    <section id="journey" className="block wrap">
      <h2>Traceroute to here</h2>
      <p className="sub">Nine hops from a slow family PC to a support desk. Open any hop.</p>
      <div className="photos">
        {photos.map(([file, caption, alt]) => (
          <figure key={file}>
            <img src={`/photos/${file}`} alt={alt} width="720" height="1080" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <ol className="trace">
        {hops.map(([when, title, text], i) => (
          <li key={when} className={open === i ? 'open' : ''}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="hop">{i + 1}</span>
              <span className="hop-title">{title}</span>
              <span className="hop-when">{when}</span>
            </button>
            {open === i && <p>{text}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}
