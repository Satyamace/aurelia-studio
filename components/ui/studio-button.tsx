import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'light' | 'outline-light'
type Size = 'md' | 'sm'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  outline: 'border border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground hover:text-background',
  light: 'bg-background text-foreground hover:bg-secondary',
  'outline-light': 'border border-background/60 text-background hover:bg-background hover:text-foreground',
}

const sizes: Record<Size, string> = {
  md: 'h-12 px-7 text-sm',
  sm: 'h-10 px-5 text-xs',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  )
}

type StudioButtonProps = ComponentProps<'button'> & { variant?: Variant; size?: Size }

export function StudioButton({ variant, size, className, type = 'button', ...props }: StudioButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />
}
