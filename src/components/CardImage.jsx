import Image from 'next/image'

export default function CardImage({ card, alt = card.name, priority = false }) {
  return <Image src={card.image.src} width={card.image.width} height={card.image.height} alt={alt} priority={priority} />
}
