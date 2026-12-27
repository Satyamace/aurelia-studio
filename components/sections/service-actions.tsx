'use client'

import { ArrowRight } from 'lucide-react'
import { useSiteActions } from '@/components/providers/site-actions'
import type { ServiceTitle } from '@/data/services'

export function ServiceActions({ service }: { service: ServiceTitle }) {
  const { enquireAbout, openPackages } = useSiteActions()
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
      <button
        type="button"
        onClick={() => enquireAbout(service)}
        className="group/link inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold tracking-wide transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Enquire
        <span className="sr-only"> about {service}</span>
        <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={openPackages}
        className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        View packages
      </button>
    </div>
  )
}
