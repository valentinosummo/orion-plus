'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { FilmCard } from './film-card'
import type { Film } from '@/types'

interface FilmRowProps {
  title: string
  subtitle?: string
  films: Film[]
  accent?: boolean
  className?: string
}

export function FilmRow({ title, subtitle, films, accent, className }: FilmRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: dir === 'right' ? 480 : -480, behavior: 'smooth' })
  }

  return (
    <section className={cn('px-8 py-10', className)}>
      {/* Row header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          {subtitle && (
            <div className="flex items-center gap-3 mb-2">
              {accent && <div className="w-5 h-px bg-ember" />}
              <span className="font-mono text-2xs tracking-metadata uppercase text-paper-4">
                {subtitle}
              </span>
            </div>
          )}
          <h2 className="font-display text-2xl font-normal tracking-tight text-paper leading-none">
            {title}
          </h2>
        </div>

        {/* Scroll controls */}
        <div className="hidden md:flex items-center gap-1">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 flex items-center justify-center text-paper-3 hover:text-paper border border-ink-4 hover:border-ink-5 transition-colors"
            aria-label="Scroll left"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 2L4 7l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 flex items-center justify-center text-paper-3 hover:text-paper border border-ink-4 hover:border-ink-5 transition-colors"
            aria-label="Scroll right"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 2l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={rowRef}
        className="film-row-scroll flex gap-4"
      >
        {films.map((film) => (
          <FilmCard
            key={film.id}
            film={film}
            className="w-[180px] md:w-[210px] flex-shrink-0"
          />
        ))}
      </div>
    </section>
  )
}
