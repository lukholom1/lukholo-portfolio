import { useEffect, useRef, useState } from 'react'
import { photos } from '../data'

// Small story-style circles that open into a full-size viewer.
export default function Reel() {
  const [open, setOpen] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal()
  }, [open])

  const step = (by) => setOpen((i) => (i + by + photos.length) % photos.length)
  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <ul className="reel">
        {photos.map((p, i) => (
          <li key={p.file}>
            <button type="button" onClick={() => setOpen(i)}>
              <img src={`/photos/${p.file.replace('.jpg', '-thumb.jpg')}`} alt="" width="88" height="88" />
              <span>{p.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="story" onClose={() => setOpen(null)} onKeyDown={onKey} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {open !== null && (
          <figure>
            <img src={`/photos/${photos[open].file}`} alt={photos[open].alt} />
            <figcaption aria-live="polite">{photos[open].caption}</figcaption>
            <div>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => dialog.current.close()}>Close</button>
              <button type="button" onClick={() => step(1)}>Next</button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  )
}
