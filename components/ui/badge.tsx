import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  dot?: string
  variant?: 'default' | 'ember' | 'outline'
  className?: string
}

export function Badge({ children, dot, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1',
        'font-mono text-2xs tracking-metadata uppercase',
        variant === 'default' && 'bg-ink-3 text-paper-3',
        variant === 'ember' && 'bg-ember-dim text-ember',
        variant === 'outline' && 'border border-ink-5 text-paper-3',
        className,
      )}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ background: dot }}
        />
      )}
      {children}
    </span>
  )
}
