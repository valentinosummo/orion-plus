import type { Metadata } from 'next'
import Link from 'next/link'
import { MOCK_FILMS } from '@/lib/mock-data'

function getFilm(slug: string) {
  const allFilms = [
    ...MOCK_FILMS.hero,
    ...MOCK_FILMS.trending,
    ...MOCK_FILMS.staff,
    ...MOCK_FILMS.awards,
  ]
  return allFilms.find((f) => f.slug === slug) ?? MOCK_FILMS.hero[0]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const film = getFilm(id)
  return { title: `Watching: ${film.title.replace('\n', ' ')}` }
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const film = getFilm(id)

  return (
    <div className="min-h-screen bg-ink flex flex-col">
      {/* Minimal nav */}
      <div className="flex items-center justify-between px-6 h-12 border-b border-ink-4">
        <Link href="/" className="font-display italic text-lg text-paper">
          Orion<span className="text-ember">+</span>
        </Link>
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4">
          {film.title.replace('\n', ' ')}
        </div>
        <Link href={`/film/${film.slug}`} className="text-sm text-paper-3 hover:text-paper">
          ← Back
        </Link>
      </div>

      {/* Player area */}
      <div className="flex-1 flex items-center justify-center bg-black">
        {film.mux_playback_id ? (
          <div className="w-full max-w-5xl aspect-video bg-ink-2 flex items-center justify-center">
            <p className="text-paper-3 text-sm font-mono">
              Mux player loads here — playback ID: {film.mux_playback_id}
            </p>
          </div>
        ) : (
          <div className="w-full max-w-5xl aspect-video bg-ink-2 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full border border-ink-5 flex items-center justify-center">
              <svg width="20" height="24" viewBox="0 0 12 14" fill="currentColor" className="text-paper-4 ml-1">
                <path d="M0 1.5C0 .56 1.02 0 1.82.5l9.5 5.5a1 1 0 010 1.73l-9.5 5.5C1.02 13.73 0 13.17 0 12.24V1.5z" />
              </svg>
            </div>
            <p className="font-display italic text-paper-3 text-lg">
              {film.title.replace('\n', ' ')}
            </p>
            <p className="font-mono text-2xs tracking-metadata uppercase text-paper-4">
              No video file attached yet
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
