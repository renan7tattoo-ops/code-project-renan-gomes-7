'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Artwork } from '@/lib/gallery-data'

interface LightboxProps {
  items: Artwork[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const [render, setRender] = useState(false)

  const current = items[index]
  const count = items.length

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + count) % count)
  }, [index, count, onNavigate])

  const goNext = useCallback(() => {
    onNavigate((index + 1) % count)
  }, [index, count, onNavigate])

  // mount animation + body scroll lock
  useEffect(() => {
    setRender(true)
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, goPrev, goNext])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) goPrev()
      else goNext()
    }
    touchStartX.current = null
    touchStartY.current = null
  }

  if (!current) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.category} — ${current.style}`}
      className={`fixed inset-0 z-[100] flex flex-col bg-neutral-950/97 backdrop-blur-sm transition-opacity duration-300 ${
        render ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4 text-neutral-300 md:px-8 md:py-6">
        <span className="text-[11px] uppercase tracking-[0.25em] tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-3 md:px-20"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="absolute left-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-white md:flex md:left-6"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <figure
          key={current.id}
          className="animate-[rise_0.5s_cubic-bezier(0.16,1,0.3,1)_both] relative flex h-full max-h-full w-full max-w-4xl items-center justify-center"
        >
          <Image
            src={current.src || '/placeholder.svg'}
            alt={current.alt}
            width={1200}
            height={1600}
            className="max-h-[68vh] w-auto object-contain md:max-h-[72vh]"
            priority
          />
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="absolute right-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-white md:flex md:right-6"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Details */}
      <div className="border-t border-white/10 px-5 py-6 md:px-8 md:py-7">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-neutral-300 sm:grid-cols-4">
            <Detail label="Category" value={current.category} />
            <Detail label="Style" value={current.style} />
            <Detail label="Placement" value={current.placement} />
            <Detail label="Session" value={current.session} />
          </div>
          {/* Mobile nav controls */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-neutral-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-neutral-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
        {label}
      </span>
      <span className="font-serif text-sm text-white">{value}</span>
    </div>
  )
}
