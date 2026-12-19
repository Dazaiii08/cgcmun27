'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { ImageAsset } from '@/data/images'

/**
 * Every image on the site goes through this component.
 * - Skeleton shimmer until the image has loaded, then a soft fade-in (skeleton handoff)
 * - If the file is missing, a branded placeholder with the SAME aspect ratio is shown (never a broken icon)
 */
export default function SmartImage({
  asset, className = '', imgClassName = '', sizes = '(min-width:1024px) 33vw, 90vw', priority = false, fit = 'cover', ratio,
}: {
  asset: ImageAsset; className?: string; imgClassName?: string; sizes?: string; priority?: boolean; fit?: 'cover' | 'contain'; ratio?: string
}) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const ref = useRef<HTMLImageElement>(null)
  // The browser may finish (or fail) loading before React attaches onLoad/onError, so check on mount too.
  useEffect(() => {
    const el = ref.current
    if (el?.complete) setState(el.naturalWidth > 0 ? 'ready' : 'error')
  }, [])
  const aspect = ratio ?? `${asset.width} / ${asset.height}`
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: aspect }}>
      {state === 'loading' && <div className="skeleton absolute inset-0" aria-hidden />}
      {state === 'error' ? (
        <Placeholder label={asset.label} />
      ) : (
        <Image
          ref={ref} src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} sizes={sizes} priority={priority}
          onLoad={() => setState('ready')} onError={() => setState('error')}
          className={`h-full w-full transition-opacity duration-500 ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${state === 'ready' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}

export function Placeholder({ label }: { label: string }) {
  return (
    <div role="img" aria-label={`${label} — image coming soon`} className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-parchment text-center p-4"
      style={{ backgroundImage: 'url(/images/textures/parchment.jpg)', backgroundSize: '600px' }}>
      <svg viewBox="0 0 64 64" className="h-10 w-10 text-gold-deep" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="32" cy="32" r="22" /><path d="M10 32h44M32 10c-9 8-9 36 0 44M32 10c9 8 9 36 0 44" />
      </svg>
      <span className="eyebrow !tracking-[.2em]">{label}</span>
      <span className="text-xs text-brown/70">Image coming soon</span>
    </div>
  )
}
