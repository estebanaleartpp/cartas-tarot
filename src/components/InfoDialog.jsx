'use client'

import { useEffect, useRef } from 'react'
import CardImage from '@/components/CardImage'

// Native <dialog>: focus trap, Esc and focus restore come from the browser. item = { title, eyebrow, text, card?, href? }
export default function InfoDialog({ item, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (item && !dialog.open) dialog.showModal()
  }, [item])

  const close = () => ref.current.close()

  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={(e) => e.target === ref.current && close()}>
      <button type="button" className="modal-close" aria-label="Cerrar" onClick={close}>×</button>
      {item?.card && (
        <div className="modal-art">
          <CardImage card={item.card} />
        </div>
      )}
      <span className="eyebrow">{item?.eyebrow}</span>
      <h2>{item?.title}</h2>
      <p>{item?.text}</p>
      {item?.href && <a className="btn btn-outline modal-link" href={item.href}>Leer su significado completo →</a>}
    </dialog>
  )
}
