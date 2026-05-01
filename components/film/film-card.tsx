import Link from 'next/link'
import Image from 'next/image'
import { cn, formatRuntime } from '@/lib/utils'
import type { Film } from '@/types'

interface FilmCardProps {
  film: Film
  className?: string
}

const ACCESS_LABELS: Record<Film['access_type'], { label: string; className: string }> = {
  subscription: { label: 'SUB', className: 'bg-ink-3 text-paper-3' },
  pay_per_view: { label: 'PPV', className: 'bg-ember-dim text-ember' },
  free: { label: 'FREE', className: 'bg-ink-3 text-paper-3' },
  ad_supported: { label: 'FREE', className: 'bg-ink-3 text-paper-3' },
}

export function FilmCard({ film, className }: FilmCardProps) {
  const access = ACCESS_LABELS[film.access_type]

  return (
    <Link
      href={`/film/${film.slug}`}
      className={cn('group block flex-shrink-0', className)}
    >
      {/* Poster */}
      <div className="relative overflow-hidden bg-ink-3 aspect-[2/3] mb-3">
        {film.poster_url ? (
          <Image
            src={film.poster_url}
            alt={film.title}
            fill
            sizes="(max-width: 768px) 40vw, 220px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-end p-3">
            <div
              className="font-display italic text-lg leading-tight text-paper-2"
              style={{ fontStyle: 'italic' }}
            >
              {film.title}
            </div>
          </div>
        )}

        {/* Bottom vignette */}
        <div className="absolute inset-0 bg-card-vignette pointer-events-none" />

        {/* Access badge */}
        <div className="absolute top-2 right-2">
          <span
            className={cn(
              'font-mono text-[9px] tracking-widest px-1.5 py-0.5 uppercase',
              access.className,
            )}
          >
            {access.label}
          </span>
        </div>

        {/* Play on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-10 h-10 rounded-full bg-paper/20 backdrop-blur-sm flex items-center justify-center border border-paper/30">
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" className="text-paper ml-0.5">
              <path d="M0 1.5C0 0.56 1.02 0 1.82 0.5l9.5 5.5a1 1 0 010 1.73l-9.5 5.5C1.02 13.73 0 13.17 0 12.24V1.5z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div>
        <div className="font-display italic text-sm leading-tight text-paper mb-1 line-clamp-2">
          {film.title}
        </div>
        <div className="font-mono text-[10px] tracking-widest uppercase text-paper-4 flex items-center gap-1.5">
          <span>{film.director}</span>
          <span className="text-ink-5">·</span>
          <span>{film.year}</span>
          <span className="text-ink-5">·</span>
          <span>{formatRuntime(film.runtime)}</span>
        </div>
      </div>
    </Link>
  )
}
