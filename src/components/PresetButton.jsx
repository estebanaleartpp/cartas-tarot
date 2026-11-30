'use client'

import { presetReading } from '@/lib/reading-preset'

export default function PresetButton({ preset, className, children }) {
  return (
    <button type="button" className={className} onClick={() => presetReading(preset)}>
      {children}
    </button>
  )
}
