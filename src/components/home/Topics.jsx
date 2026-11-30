import Icon from '@/components/icons/Icon'
import PresetButton from '@/components/PresetButton'

const TOPICS = [
  { id: 'amor', icon: 'heart', title: 'Tarot del amor', text: 'Vínculos, emociones y relaciones.', question: '¿Qué necesito comprender sobre mis relaciones?' },
  { id: 'trabajo', icon: 'work', title: 'Tarot del trabajo', text: 'Decisiones, cambios y tu camino profesional.', question: '¿Qué puedo observar en mi camino profesional?' },
  { id: 'dinero', icon: 'coin', title: 'Tarot del dinero', text: 'Tu relación con los recursos y la estabilidad.', question: '¿Qué puedo revisar en mi relación con los recursos?' },
  { id: 'futuro', icon: 'moon', title: 'Tarot del futuro', text: 'Posibilidades, nuevas etapas y perspectivas.', question: '¿Qué posibilidades puedo considerar en mi próxima etapa?' },
]

export default function Topics() {
  return (
    <section className="topic-section" id="temas">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Cada pregunta tiene su espacio</span>
            <h2>¿Qué quieres explorar hoy?</h2>
            <p>Encuentra una tirada pensada para el momento que estás viviendo.</p>
          </div>
        </div>
        <div className="topics">
          {TOPICS.map((topic) => (
            <PresetButton key={topic.id} className="topic" preset={{ deck: 'major', count: 3, question: topic.question }}>
              <span className="topic-icon"><Icon name={topic.icon} /></span>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
              <span className="arrow">Explorar mi tirada →</span>
            </PresetButton>
          ))}
        </div>
      </div>
    </section>
  )
}
