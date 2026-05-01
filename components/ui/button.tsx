import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'ember'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-ui font-medium transition-all duration-150',
        'disabled:opacity-40 disabled:cursor-not-allowed',

        // Variants
        variant === 'primary' &&
          'bg-paper text-ink hover:bg-paper/90 active:scale-[0.98]',
        variant === 'secondary' &&
          'bg-ink-3 text-paper hover:bg-ink-4 border border-ink-4 active:scale-[0.98]',
        variant === 'ghost' &&
          'text-paper-3 hover:text-paper hover:bg-ink-3',
        variant === 'ember' &&
          'bg-ember text-ink hover:bg-ember/90 active:scale-[0.98]',

        // Sizes
        size === 'sm' && 'px-3 py-1.5 text-xs',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3.5 text-base',

        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
