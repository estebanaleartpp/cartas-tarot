'use client'

import { useState } from 'react'
import Icon from '@/components/icons/Icon'
import InfoDialog from '@/components/InfoDialog'

const GUIDES = [
  {
    icon: 'book',
    title: 'Cómo empezar a leer el tarot',
    summary: 'Conoce los arcanos y cómo acercarte a una lectura desde cero.',
    text: 'Empieza por conocer los 22 arcanos mayores y sus símbolos. Elige una carta, observa la imagen y anota qué ideas te sugiere. Después, consulta su significado y relaciónalo con una pregunta abierta.\n\nEvita interpretar la carta como una certeza: el objetivo es explorar una perspectiva, no adivinar hechos.',
  },
  {
    icon: 'three',
    title: 'Cómo interpretar tres cartas',
    summary: 'Aprende a conectar pasado, presente y futuro como una historia.',
    text: 'Asigna un papel a cada posición antes de sacar las cartas: pasado, presente y futuro. El pasado representa experiencias relevantes, el presente lo que puedes observar ahora y el futuro una posibilidad para considerar.\n\nBusca temas que conecten las tres imágenes. Elige una acción concreta que dependa de ti.',
  },
  {
    icon: 'spark',
    title: 'Cómo hacer buenas preguntas',
    summary: 'Formula preguntas abiertas que te ayuden a descubrir nuevas perspectivas.',
    text: 'Las preguntas abiertas suelen ofrecer más espacio para pensar que las preguntas de sí o no. Prueba «¿Qué puedo comprender de esta situación?» o «¿Qué opciones puedo considerar?».\n\nNo delegues decisiones importantes en el azar. Usa las cartas como apoyo para reflexionar, no como sustituto de información fiable.',
  },
]

export default function Guides() {
  const [item, setItem] = useState(null)

  return (
    <section className="section" id="guias">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Aprende a leer los símbolos</span>
            <h2>Tu camino en el tarot</h2>
            <p>Guías sencillas para empezar a comprender cada tirada.</p>
          </div>
        </div>
        <div className="guide-grid">
          {GUIDES.map((guide) => (
            <button key={guide.title} type="button" className="guide" onClick={() => setItem({ title: guide.title, eyebrow: 'Guía de tarot', text: guide.text })}>
              <Icon name={guide.icon} />
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <span className="text-link">Leer guía →</span>
            </button>
          ))}
        </div>
      </div>
      <InfoDialog item={item} onClose={() => setItem(null)} />
    </section>
  )
}
