export const FAQS = [
  ['¿Es gratis hacer una tirada de tarot?', 'Sí. Puedes elegir una, tres o cinco cartas y realizar la lectura sin crear una cuenta.'],
  ['¿Qué diferencia hay entre los 22 arcanos y las 78 cartas?', 'Los 22 arcanos mayores representan grandes arquetipos. El mazo completo añade 56 arcanos menores, organizados en copas, espadas, bastos y oros.'],
  ['¿El tarot predice el futuro?', 'No hay evidencia de que las cartas predigan acontecimientos futuros. Esta experiencia usa sus símbolos como una herramienta de reflexión y entretenimiento.'],
  ['¿Qué diferencia hay con la baraja española?', 'La baraja española de 40 cartas contiene cuatro palos y no tiene arcanos mayores. Su tradición interpretativa es diferente del tarot.'],
  ['¿Se guardan mis preguntas?', 'Esta versión funciona directamente en tu navegador y no envía ni almacena tus preguntas en un servidor. La carta del día guarda únicamente su selección en el almacenamiento local, si está disponible.'],
]

// items: [question, answer] pairs; topic pages pass their own
export default function Faq({ items = FAQS, subtitle = 'Una lectura es una invitación a pensar, no una respuesta definitiva.' }) {
  return (
    <section className="section faq-section" id="preguntas">
      <div className="wrap faq-layout">
        <div>
          <span className="eyebrow">Antes de comenzar</span>
          <h2>Preguntas frecuentes</h2>
          <p>{subtitle}</p>
        </div>
        <div>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
