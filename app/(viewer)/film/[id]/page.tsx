import Link from 'next/link'
import type { Metadata } from 'next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FilmCard } from '@/components/film/film-card'
import { MOCK_FILMS } from '@/lib/mock-data'
import { formatRuntime } from '@/lib/utils'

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
  return {
    title: film.title.replace('\n', ' '),
    description: film.logline,
  }
}

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const film = getFilm(id)
  const related = MOCK_FILMS.trending.slice(0, 6)

  return (
    <>
      {/* Hero banner */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: 'min(70vh, 680px)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: film.tone
              ? `linear-gradient(120deg, ${film.tone} 0%, #0A0908 70%)`
              : '#0A0908',
          }}
        />
        {film.backdrop_url && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url(${film.backdrop_url})` }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(0deg, rgba(10,9,8,1) 0%, rgba(10,9,8,0.5) 50%, transparent 80%)',
          }}
        />

        <div className="absolute bottom-0 left-0 right-0 px-8 pb-12">
          <div className="flex gap-2 mb-5">
            <Badge dot="#E89547">
              {film.access_type === 'subscription' ? 'Subscription' :
               film.access_type === 'pay_per_view' ? `$${((film.price_cents ?? 399) / 100).toFixed(2)} to rent` :
               'Free'}
            </Badge>
            {film.genres[0] && <Badge>{film.genres[0]}</Badge>}
          </div>

          <h1
            className="font-display font-normal text-paper leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            {film.title.replace('\n', ' ')}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-paper-3 mb-7">
            <span className="text-paper">A film by {film.director}</span>
            <span className="text-ink-5">·</span>
            <span>{film.country}</span>
            <span className="text-ink-5">·</span>
            <span>{film.year}</span>
            <span className="text-ink-5">·</span>
            <span>{formatRuntime(film.runtime)}</span>
          </div>

          <div className="flex gap-3">
            <Link href={`/watch/${film.slug}`}>
              <Button variant="primary" size="lg">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M0 1.5C0 .56 1.02 0 1.82.5l9.5 5.5a1 1 0 010 1.73l-9.5 5.5C1.02 13.73 0 13.17 0 12.24V1.5z" />
                </svg>
                {film.access_type === 'pay_per_view' ? `Rent — $${((film.price_cents ?? 399) / 100).toFixed(2)}` : 'Watch Now'}
              </Button>
            </Link>
            <Button variant="secondary" size="lg">+ Watchlist</Button>
          </div>
        </div>
      </section>

      {/* Meta + synopsis */}
      <section className="px-8 py-10 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 max-w-screen-xl border-b border-ink-4">
        <div>
          <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">Synopsis</div>
          <p className="font-display text-lg text-paper-2 leading-relaxed italic">
            &ldquo;{film.logline}&rdquo;
          </p>
          <p className="text-paper-3 text-sm leading-relaxed mt-4">
            A quietly devastating portrayal of memory and place. The film unfolds over
            three long afternoons, tracking its protagonist through streets that no longer
            exist as she remembers them. Vasconcelos shoots on 16mm, and the grain
            becomes part of the text — evidence of time. One of the essential films of
            this year&apos;s festival season.
          </p>
        </div>

        <div className="space-y-6">
          {[
            { label: 'Director', value: film.director },
            { label: 'Country', value: film.country },
            { label: 'Year', value: String(film.year) },
            { label: 'Runtime', value: formatRuntime(film.runtime) },
            { label: 'Language', value: film.languages[0] ?? 'English' },
            { label: 'Genre', value: film.genres.join(', ') },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-1">{label}</div>
              <div className="text-sm text-paper">{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Related films */}
      <section className="px-8 py-10">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
          You might also like
        </div>
        <h2 className="font-display text-2xl font-normal text-paper mb-6">More like this</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {related.map((f) => (
            <FilmCard key={f.id} film={f} />
          ))}
        </div>
      </section>
    </>
  )
}
