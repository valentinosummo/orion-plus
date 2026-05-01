'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Step = 'file' | 'details' | 'pricing' | 'review'

const STEPS: { id: Step; label: string }[] = [
  { id: 'file', label: '01 · Upload' },
  { id: 'details', label: '02 · Details' },
  { id: 'pricing', label: '03 · Pricing' },
  { id: 'review', label: '04 · Publish' },
]

export default function UploadPage() {
  const [step, setStep] = useState<Step>('file')
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const currentIndex = STEPS.findIndex((s) => s.id === step)

  return (
    <div className="px-8 py-10 max-w-3xl">
      {/* Header */}
      <div className="mb-10">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
          <span className="text-ember">◆</span> Studio · Upload
        </div>
        <h1 className="font-display text-4xl font-normal tracking-tight text-paper">
          Add a <span className="italic">new film.</span>
        </h1>
      </div>

      {/* Step indicators */}
      <div className="flex gap-2 mb-10">
        {STEPS.map(({ id, label }, i) => (
          <button
            key={id}
            onClick={() => i < currentIndex && setStep(id)}
            className={`font-mono text-2xs tracking-metadata uppercase px-3 py-1.5 transition-colors ${
              id === step
                ? 'bg-paper text-ink'
                : i < currentIndex
                  ? 'text-paper-3 border border-ink-5 cursor-pointer hover:border-paper-4'
                  : 'text-paper-4 border border-ink-4 cursor-not-allowed'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Step content */}
      {step === 'file' && (
        <div>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              const f = e.dataTransfer.files[0]
              if (f) setFile(f)
            }}
            className={`border-2 border-dashed p-16 text-center transition-colors ${
              dragging ? 'border-ember bg-ember-dim' : 'border-ink-4 hover:border-ink-5'
            }`}
          >
            {file ? (
              <div>
                <div className="font-mono text-2xs tracking-metadata uppercase text-ember mb-3">◆ File selected</div>
                <div className="font-display italic text-paper text-lg mb-2">{file.name}</div>
                <div className="text-sm text-paper-3">{(file.size / 1024 / 1024).toFixed(1)} MB</div>
                <button
                  onClick={() => setFile(null)}
                  className="mt-4 text-xs text-paper-4 hover:text-paper underline underline-offset-2"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <div className="text-4xl text-paper-4 mb-5 font-mono">↑</div>
                <div className="font-display italic text-paper text-xl mb-2">Drop your film here</div>
                <div className="text-sm text-paper-3 mb-6">MP4, MOV, or MXF · Up to 50 GB</div>
                <label className="cursor-pointer">
                  <span className="bg-paper text-ink text-sm font-medium px-5 py-2.5 hover:bg-paper/90 transition-colors">
                    Browse files
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) setFile(f)
                    }}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="mt-3 text-xs text-paper-4 font-mono">
            Your film will be transcoded by Mux and stored with DRM protection.
          </div>

          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              disabled={!file}
              onClick={() => setStep('details')}
            >
              Continue →
            </Button>
          </div>
        </div>
      )}

      {step === 'details' && (
        <div className="space-y-6">
          {[
            { label: 'Title', type: 'text', placeholder: 'The Afternoons of Lisbon' },
            { label: 'Director', type: 'text', placeholder: 'Clara Vasconcelos' },
            { label: 'Country', type: 'text', placeholder: 'Portugal' },
            { label: 'Year', type: 'number', placeholder: '2025' },
            { label: 'Runtime (minutes)', type: 'number', placeholder: '94' },
          ].map(({ label, type, placeholder }) => (
            <div key={label}>
              <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
                {label}
              </label>
              <input
                type={type}
                placeholder={placeholder}
                className="w-full bg-ink-3 border border-ink-4 text-paper text-sm px-4 py-3 focus:border-ember transition-colors"
              />
            </div>
          ))}

          <div>
            <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
              Logline
            </label>
            <textarea
              rows={3}
              placeholder="A retired cartographer redraws the streets of her youth from memory."
              className="w-full bg-ink-3 border border-ink-4 text-paper text-sm px-4 py-3 focus:border-ember transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
              Genre
            </label>
            <div className="flex flex-wrap gap-2">
              {['Drama', 'Documentary', 'Short', 'Experimental', 'Animation', 'Horror', 'Comedy'].map((g) => (
                <button
                  key={g}
                  className="font-mono text-2xs tracking-metadata uppercase px-3 py-1.5 border border-ink-4 text-paper-3 hover:border-ember hover:text-paper transition-colors"
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => setStep('file')}>← Back</Button>
            <Button variant="primary" onClick={() => setStep('pricing')}>Continue →</Button>
          </div>
        </div>
      )}

      {step === 'pricing' && (
        <div className="space-y-5">
          {[
            { id: 'sub', label: 'Subscription', desc: 'Available to all subscribers. Earn per stream.' },
            { id: 'ppv', label: 'Pay-per-view', desc: 'Set a rental price. Earn 100% minus processing.' },
            { id: 'free', label: 'Free with ads', desc: 'Broadest reach. Earn from ad revenue share.' },
          ].map(({ id, label, desc }) => (
            <label key={id} className="flex items-start gap-4 p-4 border border-ink-4 cursor-pointer hover:border-ink-5 transition-colors">
              <input type="radio" name="access" value={id} className="mt-1 accent-ember" />
              <div>
                <div className="font-display italic text-paper mb-1">{label}</div>
                <div className="text-sm text-paper-3">{desc}</div>
              </div>
            </label>
          ))}

          <div>
            <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
              Rental price (pay-per-view only)
            </label>
            <div className="flex items-center gap-2">
              <span className="text-paper-3 text-sm">$</span>
              <input
                type="number"
                min="1.99"
                step="0.50"
                defaultValue="3.99"
                className="w-32 bg-ink-3 border border-ink-4 text-paper text-sm px-4 py-3 focus:border-ember transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => setStep('details')}>← Back</Button>
            <Button variant="primary" onClick={() => setStep('review')}>Continue →</Button>
          </div>
        </div>
      )}

      {step === 'review' && (
        <div>
          <div className="border border-ink-4 p-6 mb-6">
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">
              Review before publishing
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-paper-3">File</span>
                <span className="text-paper font-mono text-xs">{file?.name ?? '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paper-3">Processing</span>
                <span className="text-amber-400 font-mono text-xs">Will begin on publish</span>
              </div>
              <div className="flex justify-between">
                <span className="text-paper-3">DRM</span>
                <span className="text-paper font-mono text-xs">Mux DRM · Enabled</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('pricing')}>← Back</Button>
            <Button variant="ember" size="lg">Publish Film</Button>
          </div>
        </div>
      )}
    </div>
  )
}
