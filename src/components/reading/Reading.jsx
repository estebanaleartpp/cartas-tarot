'use client'

import { useEffect, useRef, useState } from 'react'
import CardImage from '@/components/CardImage'
import Icon from '@/components/icons/Icon'
import PaidNotice from '@/components/PaidNotice'
import WhatsAppButton from '@/components/WhatsAppButton'
import { SPANISH_BACK, TAROT_BACK, majors, minors, spanish } from '@/data/cards'
import { PRESET_EVENT } from '@/lib/reading-preset'

const POSITIONS = {
  1: ['Mensaje del día'],
  3: ['Pasado', 'Presente', 'Futuro'],
  5: ['Situación', 'Desafío', 'Raíz', 'Consejo', 'Perspectiva'],
}

const DECKS = {
  major: { label: 'Arcanos mayores · 22 cartas', cards: majors, back: TAROT_BACK },
  full: { label: 'Tarot completo · 78 cartas', cards: [...majors, ...minors], back: TAROT_BACK },
  spanish: { label: 'Baraja española · 40 cartas', cards: spanish, back: SPANISH_BACK },
}

const SPREADS = [
  { count: 1, icon: 'card', title: 'Una carta', subtitle: 'Un mensaje para hoy' },
  { count: 3, icon: 'three', title: 'Tres cartas', subtitle: 'Pasado, presente, futuro' },
  { count: 5, icon: 'cross', title: 'Tirada en cruz', subtitle: 'Cinco perspectivas' },
]

const DECK_PILLS = [
  ['major', '22 Arcanos'],
  ['full', '78 cartas'],
  ['spanish', 'Española · 40'],
]

const SHUFFLE_MS = 720

const shuffled = (pool) => {
  const cards = pool.slice()
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

// Card of the day: the same card all day for each deck, kept in localStorage when available
const dailyCard = (deck, pool) => {
  const today = new Date()
  const key = `cartas-tarot-daily-${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}-${deck}`
  try {
    const stored = localStorage.getItem(key)
    const index = Number(stored)
    if (stored !== null && Number.isInteger(index) && index >= 0 && index < pool.length) return pool[index]
    const picked = Math.floor(Math.random() * pool.length)
    localStorage.setItem(key, String(picked))
    return pool[picked]
  } catch {
    return pool[Math.floor(Math.random() * pool.length)]
  }
}

const headingFor = (stage, complete) =>
  stage === 0 ? 'Deja que las cartas hablen.' : stage === 1 ? 'Es momento de cortar el mazo.' : complete ? 'Tu tirada está revelada.' : 'Revela tus cartas.'

const descriptionFor = (stage, complete, daily) => {
  if (stage === 0) return daily ? 'Encuentra tu carta de hoy. Se mantiene la misma selección durante el día.' : 'Piensa en tu pregunta y mezcla el mazo cuando estés listo.'
  if (stage === 1) return 'Cuando quieras, corta el mazo para preparar la lectura.'
  return complete ? 'Lee cada carta en relación con su posición.' : 'Pulsa cada carta o revela la tirada completa.'
}

const actionFor = (stage, complete, shuffling) =>
  shuffling ? 'Mezclando…' : stage === 0 ? '✦ Mezclar las cartas' : stage === 1 ? 'Cortar el mazo ✂' : complete ? '✦ Hacer otra tirada' : 'Revelar todas las cartas'

// initial: preset for topic pages ({ deck, count, question }); title/subtitle: the section heading
export default function Reading({
  initial = {},
  title = 'Elige tu tirada de tarot',
  subtitle = 'No necesitas saber leer las cartas. Elige una tirada, mezcla el mazo y descubre cada símbolo.',
}) {
  const [count, setCount] = useState(initial.count ?? 3)
  const [deck, setDeck] = useState(initial.deck ?? 'major')
  const [daily, setDaily] = useState(false)
  const [question, setQuestion] = useState(initial.question ?? '')
  const [stage, setStage] = useState(0)
  const [drawn, setDrawn] = useState([])
  const [revealed, setRevealed] = useState([])
  const [shuffling, setShuffling] = useState(false)
  const timer = useRef(null)
  const resultRef = useRef(null)

  const complete = stage === 2 && revealed.length === count

  const reset = () => {
    clearTimeout(timer.current)
    setShuffling(false)
    setStage(0)
    setDrawn([])
    setRevealed([])
  }

  useEffect(() => {
    const onPreset = ({ detail }) => {
      setCount(detail.count ?? 3)
      setDeck(detail.deck ?? 'major')
      setDaily(Boolean(detail.daily))
      setQuestion(detail.question ?? '')
      reset()
    }
    window.addEventListener(PRESET_EVENT, onPreset)
    return () => {
      window.removeEventListener(PRESET_EVENT, onPreset)
      clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    if (complete) resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [complete])

  const onMainAction = () => {
    if (shuffling) return
    if (stage === 0) {
      setShuffling(true)
      timer.current = setTimeout(() => {
        setShuffling(false)
        setStage(1)
      }, SHUFFLE_MS)
      return
    }
    if (stage === 1) {
      const pool = DECKS[deck].cards
      setDrawn(daily ? [dailyCard(deck, pool)] : shuffled(pool).slice(0, count))
      setStage(2)
      return
    }
    if (!complete) return setRevealed(drawn.map((_, i) => i))
    reset()
  }

  const reveal = (i) => {
    if (stage === 2 && !revealed.includes(i)) setRevealed([...revealed, i])
  }

  const pickSpread = (next) => {
    setCount(next)
    setDaily(false)
    reset()
  }

  const pickDeck = (next) => {
    setDeck(next)
    reset()
  }

  const positions = POSITIONS[count]
  const trimmedQuestion = question.trim()

  return (
    <section className="reading-section" id="tirada">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Tu espacio de reflexión</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <a className="text-link" href="/#guias">¿Cómo funciona el tarot? <span aria-hidden="true">↗</span></a>
        </div>

        <div className="reading-grid">
          <aside className="reading-config" aria-label="Configuración de tirada">
            <div>
              <span className="config-label">01 / Tipo de tirada</span>
              <div className="choice-list">
                {SPREADS.map((spread) => (
                  <button key={spread.count} type="button" className="choice" aria-pressed={spread.count === count} onClick={() => pickSpread(spread.count)}>
                    <Icon name={spread.icon} />
                    <span>
                      <strong>{spread.title}</strong>
                      <small>{spread.subtitle}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="config-label">02 / Tu mazo</span>
              <div className="deck-options">
                {DECK_PILLS.map(([id, label]) => (
                  <button key={id} type="button" className="pill" aria-pressed={id === deck} onClick={() => pickDeck(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="config-label" htmlFor="question">03 / Tu pregunta (opcional)</label>
              <textarea
                className="question"
                id="question"
                maxLength={350}
                placeholder="¿Qué necesito comprender en este momento?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
          </aside>

          <div className="reading-table">
            <div className="table-top">
              <span>{DECKS[deck].label}</span>
              <div className="steps" aria-label="Pasos de la tirada">
                {['Mezclar', 'Cortar', 'Revelar'].map((title, i) => (
                  <span key={title} className={`step ${i <= Math.min(stage, 2) ? 'active' : ''}`} title={title}>{i + 1}</span>
                ))}
              </div>
            </div>
            <h3 className="table-heading">{headingFor(stage, complete)}</h3>
            <p className="table-desc" aria-live="polite">{descriptionFor(stage, complete, daily)}</p>
            <div className={`spread ${shuffling ? 'shuffle' : ''}`} data-count={count}>
              {positions.map((position, i) => {
                const open = revealed.includes(i)
                const card = drawn[i]
                return (
                  <div key={position} className="slot">
                    <button
                      type="button"
                      className="card-btn"
                      disabled={stage !== 2 || open}
                      aria-label={open ? card.name : `Revelar carta ${position}`}
                      onClick={() => reveal(i)}
                    >
                      {open ? <CardImage card={card} /> : <CardImage card={DECKS[deck].back} alt="" />}
                    </button>
                    <span className="slot-label">{position}</span>
                    {open && <span className="slot-name">{card.name}</span>}
                  </div>
                )
              })}
            </div>
            <div className="table-actions">
              <button type="button" className="btn btn-gold" disabled={shuffling} onClick={onMainAction}>
                {actionFor(stage, complete, shuffling)}
              </button>
              {stage > 0 && !complete && (
                <button type="button" className="btn btn-ghost" onClick={reset}>Nueva tirada</button>
              )}
            </div>
            <p className="table-note">Lectura simbólica para el autoconocimiento, no una predicción.</p>
          </div>
        </div>

        <div ref={resultRef} className={`result ${complete ? 'show' : ''}`} aria-live="polite">
          {complete && (
            <>
              <h3>Tu lectura</h3>
              <p className="result-question">
                {trimmedQuestion ? `Tu pregunta: ${trimmedQuestion}` : 'Una lectura para reflexionar sobre tu momento actual.'}
              </p>
              <div className="result-grid">
                {drawn.map((card, i) => (
                  <div key={card.id} className="result-item">
                    <small>{positions[i]}</small>
                    <strong>{card.name}</strong>
                    <p>{card.meaning}</p>
                  </div>
                ))}
              </div>
              <div className="result-cta">
                <p>
                  <strong>¿Quieres que una tarotista lea tu tirada?</strong> Jermar hace lecturas personales con cartas de tarot por WhatsApp o videollamada.
                </p>
                <WhatsAppButton origin="tirada">Escribirle a Jermar</WhatsAppButton>
              </div>
              <PaidNotice className="result-notice" />
            </>
          )}
        </div>
      </div>
    </section>
  )
}
