import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'dark', id }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn('flex max-w-2xl flex-col gap-5', align === 'center' && 'mx-auto items-center text-center')}
    >
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'font-serif text-4xl font-medium leading-[1.05] text-balance md:text-5xl lg:text-6xl',
          tone === 'light' ? 'text-background' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-relaxed text-pretty md:text-lg',
            tone === 'light' ? 'text-background/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
