'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import {
  artworks,
  categories,
  type Category,
} from '@/lib/gallery-data'
import { Reveal } from '@/components/reveal'
import { Lightbox } from '@/components/lightbox'

type Filter = 'All' | Category

const filters: Filter[] = ['All', ...categories]

export function GallerySection() {
  const [active, setActive] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () =>
      active === 'All'
        ? artworks
        : artworks.filter((a) => a.category === active),
    [active],
  )

  return (
    <section id="art" className="scroll-mt-24 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <span>05</span>
            <span className="h-px flex-1 bg-border" />
            <span>My Art</span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 pt-10 md:flex-row md:items-end md:justify-between md:pt-16">
          <Reveal>
            <h2 className="font-serif text-[clamp(2.5rem,8vw,6rem)] font-medium leading-[0.95] tracking-[-0.02em] text-balance">
              My <span className="italic">art</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
              A curated selection of recent work. Select a category to filter
              the gallery, then tap any piece to explore it in full.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filter artwork by category"
            className="mt-10 flex flex-wrap gap-2 md:mt-14"
          >
            {filters.map((filter) => {
              const isActive = active === filter
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActive(filter)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors duration-300 md:px-5',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
                  )}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {visible.map((art, i) => (
            <button
              type="button"
              key={art.id}
              onClick={() => setOpenIndex(i)}
              className="group relative block aspect-[3/4] overflow-hidden bg-muted text-left"
              aria-label={`Open ${art.style} — ${art.placement}`}
            >
              <Image
                src={art.src || '/placeholder.svg'}
                alt={art.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                    {art.category}
                  </p>
                  <p className="font-serif text-base leading-tight">
                    {art.style}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          items={visible}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  )
}
