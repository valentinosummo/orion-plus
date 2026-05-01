'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatRuntime } from '@/lib/utils'
import type { Film } from '@/types'

interface HeroProps {
  film: Film
  index: number
  total: number
  onPrev?: () => void
  onNext?: () => void
}

export function Hero({ film, index, total, onPrev, onNext }: HeroProps) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: 'min(88vh, 800px)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: film.tone
            ? `linear-gradient(120deg, ${film.tone} 0%, #0A0908 75%)`
            : '#0A0908',
        }}
      />

      {/* Scanline texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0, transparent 11px, rgba(0,0,0,0.18) 11px, rgba(0,0,0,0.18) 12px)',
        }}
      />

      {/* Backdrop image */}
      {film.backdrop_url && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${film.backdrop_url})` }}
        />
      )}

      {/* Gradient vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, rgba(10,9,8,0.95) 0%, rgba(10,9,8,0.4) 40%, transparent 65%)',
        }}
      />

      {/* Top metadata */}
      <div className="absolute top-6 left-8 font-mono text-[10px] text-paper-4 tracking-widest uppercase">
        [ still · opening sequence · 00:04:12 ]
      </div>
      <div className="absolute top-6 right-8 font-mono text-[11px] text-paper-3 tracking-widest uppercase">
        Now Showing · {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 px-8 pb-16 md:pb-20">
        <div className="max-w-3xl">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge dot="#E89547" variant="default">Featured Today</Badge>
            {film.genres[0] && (
              <Badge variant="default">
                {film.genres[0]} · {formatRuntime(film.runtime)}
              </Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display font-normal text-paper leading-none mb-5"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.75rem)', letterSpacing: '-0.025em' }}
          >
            {film.title}
          </h1>

          {/* Logline */}
          <p className="font-display italic text-paper-2 leading-relaxed mb-6 max-w-2xl"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
          >
            &ldquo;{film.logline}&rdquo;
          </p>

          {/* Credits */}
          <div className="flex flex-wrap items-center gap-2 text-sm text-paper-3 mb-8">
            <span className="text-paper">A film by {film.director}</span>
            <span className="text-ink-5">·</span>
            <span>{film.country}</span>
            <span className="text-ink-5">·</span>
            <span>{film.year}</span>
            <span className="text-ink-5">·</span>
            <span>{formatRuntime(film.runtime)}</span>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <Link href={`/watch/${film.slug}`}>
              <Button variant="primary" size="lg" className="gap-2.5">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M0 1.5C0 .56 1.02 0 1.82.5l9.5 5.5a1 1 0 010 1.73l-9.5 5.5C1.02 13.73 0 13.17 0 12.24V1.5z" />
                </svg>
                Watch Now
              </Button>
            </Link>
            <Link href={`/film/${film.slug}`}>
              <Button variant="secondary" size="lg">
                More Info
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Nav arrows */}
      {total > 1 && (
        <div className="absolute right-8 bottom-16 flex gap-2">
          <button
            onClick={onPrev}
            className="w-9 h-9 border border-paper/20 flex items-center justify-center text-paper-3 hover:text-paper hover:border-paper/40 transition-colors"
            aria-label="Previous film"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 2L4 7l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={onNext}
            className="w-9 h-9 border border-paper/20 flex items-center justify-center text-paper-3 hover:text-paper hover:border-paper/40 transition-colors"
            aria-label="Next film"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 2l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
