import Image from 'next/image'
import { CHATGPT_APP_URL } from '@/lib/site'

// Promotes the TiradaCruz app inside ChatGPT (the MCP). className picks the button look for light or dark sections.
export default function ChatGPTButton({ origin, className = 'btn-outline' }) {
  return (
    <a href={CHATGPT_APP_URL} target="_blank" rel="noopener noreferrer" data-cta={`chatgpt_app_${origin}`} className={`btn ${className}`}>
      <Image src="/brand/openai-directory-icon-512.png" alt="ChatGPT" width={20} height={20} className="chatgpt-icon" />
      Usar en ChatGPT
    </a>
  )
}
