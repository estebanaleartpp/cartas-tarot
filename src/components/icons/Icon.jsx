// Uses a symbol from IconSprite (rendered once in the layout)
export default function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  )
}
