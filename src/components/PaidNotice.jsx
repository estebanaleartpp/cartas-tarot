import { PAID_NOTICE } from '@/lib/site'

// Visible (not fine print) next to every contact with Jermar
export default function PaidNotice({ className = '' }) {
  return (
    <p role="note" className={`notice ${className}`}>
      <strong>{PAID_NOTICE.label}</strong> {PAID_NOTICE.text}
    </p>
  )
}
