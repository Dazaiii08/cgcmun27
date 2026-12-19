'use client'
import { motion } from 'motion/react'
import { useState } from 'react'

/** Switch with a subtle squash-and-recover on the knob. */
export default function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  const [pressed, setPressed] = useState(false)
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      className="flex min-h-[48px] items-center gap-3 text-sm font-semibold uppercase tracking-[.14em] text-wine">
      <span className={`relative h-8 w-14 rounded-full transition-colors duration-200 ${checked ? 'bg-burgundy' : 'bg-burgundy/25'}`}>
        <motion.span layout className="absolute top-1 h-6 rounded-full bg-ivory shadow" initial={false}
          animate={{ left: checked ? (pressed ? 22 : 28) : 4, width: pressed ? 30 : 24, scaleY: pressed ? 0.88 : 1 }}
          transition={{ type: 'spring', stiffness: 600, damping: 30 }} />
      </span>
      {label}
    </button>
  )
}
