import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export const controlClasses = cn(
  'block w-full rounded-md border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/70',
  'transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-ring/30',
  'aria-[invalid=true]:border-destructive aria-[invalid=true]:focus:ring-destructive/20',
  'disabled:cursor-not-allowed disabled:opacity-60 md:text-sm',
)

type FieldProps = {
  id: string
  label: string
  error?: string
  optional?: boolean
  className?: string
  children: ReactNode
}

export function Field({ id, label, error, optional, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
        <span>{label}</span>
        {optional && <span className="font-normal normal-case tracking-normal text-muted-foreground">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm leading-snug text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function fieldAria(id: string, error?: string) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  } as const
}
