'use client'

import { useEffect, useRef, useState } from 'react'
import CardImage from '@/components/CardImage'
import PaidNotice from '@/components/PaidNotice'
import WhatsAppButton from '@/components/WhatsAppButton'
import { TAROT_BACK, majors } from '@/data/cards'
import { ANSWER_LABELS, YES_NO } from '@/data/yes-no'

const SHUFFLE_MS = 720

// One major arcana answers yes, no or maybe, with the reason for that card
export default function YesNoReading() {
  const [question, setQuestion] = useState('')
  const [index, setIndex] = useState(null)
  const [shuffling, setShuffling] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const draw = () => {
    setIndex(null)
    setShuffling(true)
    timer.current = setTimeout(() => {
      setShuffling(false)
      setIndex(Math.floor(Math.random() * majors.length))
    }, SHUFFLE_MS)
  }

  const card = index === null ? null : majors[index]
  const result = index === null ? null : YES_NO[index]

  return (
    <section className="reading-section" id="tirada">
      <div className="wrap">
        <div className="yesno">
          <div className="reading-config">
            <label className="config-label" htmlFor="question">Tu pregunta</label>
            <textarea
              className="question"
              id="question"
              maxLength={200}
              placeholder="¿Es buen momento para dar este paso?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button type="button" className="btn btn-primary" disabled={shuffling} onClick={draw}>
              {shuffling ? 'Mezclando…' : card ? '✦ Sacar otra carta' : '✦ Sacar una carta'}
            </button>
          </div>
          <div className="reading-table yesno-table" aria-live="polite">
            <div className={`yesno-card ${shuffling ? 'shuffle' : ''}`}>
              <div className="card-btn">
                {card ? <CardImage card={card} /> : <CardImage card={TAROT_BACK} alt="" />}
              </div>
            </div>
            {result ? (
              <div className="yesno-answer">
                <span className={`yesno-badge ${result.answer}`}>{ANSWER_LABELS[result.answer]}</span>
                <h3 className="table-heading">{card.name}</h3>
                <p className="table-desc">{result.reason}</p>
              </div>
            ) : (
              <p className="table-desc">Piensa en tu pregunta y saca una carta cuando estés listo.</p>
            )}
          </div>
        </div>
        {result && (
          <div className="result show">
            <p className="result-question">
              {question.trim() ? `Tu pregunta: ${question.trim()}` : 'Una respuesta para tomarle el pulso a tu intuición.'}
            </p>
            <p>{card.meaning}</p>
            <div className="result-cta">
              <p>
                <strong>¿Quieres mirarlo con más calma?</strong> Jermar puede leer tu pregunta con más contexto que una sola carta, por WhatsApp o videollamada.
              </p>
              <WhatsAppButton origin="si_o_no">Escribirle a Jermar</WhatsAppButton>
            </div>
            <PaidNotice className="result-notice" />
          </div>
        )}
      </div>
    </section>
  )
}
