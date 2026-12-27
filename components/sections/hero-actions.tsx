'use client'

import { ArrowRight, Download } from 'lucide-react'
import { useSiteActions } from '@/components/providers/site-actions'
import { StudioButton, buttonClasses } from '@/components/ui/studio-button'

export function HeroActions() {
  const { openPackages } = useSiteActions()
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <a href="#gallery" className={buttonClasses('light')}>
        Explore Portfolio
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
      <StudioButton variant="outline-light" onClick={openPackages}>
        <Download className="size-4" aria-hidden="true" />
        Download Photography Packages
      </StudioButton>
    </div>
  )
}
