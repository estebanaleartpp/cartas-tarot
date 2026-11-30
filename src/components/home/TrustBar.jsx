import Icon from '@/components/icons/Icon'

const ITEMS = [
  ['card', 'Tarot completo'],
  ['shield', 'Tu pregunta es privada'],
  ['clock', 'A tu propio ritmo'],
]

export default function TrustBar() {
  return (
    <div className="trust">
      <div className="wrap">
        {ITEMS.map(([icon, label]) => (
          <span key={icon}><Icon name={icon} /> {label}</span>
        ))}
      </div>
    </div>
  )
}
