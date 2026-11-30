'use client'

import { useState } from 'react'
import Icon from '@/components/icons/Icon'
import WhatsAppButton from '@/components/WhatsAppButton'

const NAV = [
  ['/#tirada', 'Tirada de tarot'],
  ['/#temas', 'Por tema'],
  ['/#cartas', 'Significado de las cartas'],
  ['/tarot-si-o-no', 'Sí o no'],
  ['/lectura-de-tarot-online', 'Lectura con Jermar'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="brand" href="/" aria-label="Cartas Tarot, inicio">
          <span className="brand-mark"><Icon name="spark" /></span>
          <span className="brand-name">Cartas Tarot<small>El lenguaje de los símbolos</small></span>
        </a>
        <nav className={`nav ${open ? 'open' : ''}`} id="nav" aria-label="Menú principal">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <WhatsAppButton origin="header" className="header-wa">
          <span className="wa-long">Habla con Jermar</span>
          <span className="wa-short">Jermar</span>
        </WhatsAppButton>
        <button type="button" className="mobile-toggle" aria-controls="nav" aria-expanded={open} aria-label="Abrir menú" onClick={() => setOpen(!open)}>
          <Icon name="menu" />
        </button>
      </div>
    </header>
  )
}
