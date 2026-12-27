'use client'

import Image from 'next/image'
import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react'
import { PackageDownloadForm } from '@/components/forms/package-download-form'
import { Modal } from '@/components/ui/modal'
import { images } from '@/data/images'
import type { ServiceTitle } from '@/data/services'

type ServiceRequest = { service: ServiceTitle; requestId: number }

type SiteActions = {
  openPackages: () => void
  enquireAbout: (service: ServiceTitle) => void
  serviceRequest: ServiceRequest | null
}

const SiteActionsContext = createContext<SiteActions | null>(null)

export function useSiteActions() {
  const context = use(SiteActionsContext)
  if (!context) throw new Error('useSiteActions must be used inside SiteActionsProvider')
  return context
}

export function SiteActionsProvider({ children }: { children: ReactNode }) {
  const [packagesOpen, setPackagesOpen] = useState(false)
  const [serviceRequest, setServiceRequest] = useState<ServiceRequest | null>(null)

  const openPackages = useCallback(() => setPackagesOpen(true), [])
  const closePackages = useCallback(() => setPackagesOpen(false), [])

  const enquireAbout = useCallback((service: ServiceTitle) => {
    setServiceRequest((previous) => ({ service, requestId: (previous?.requestId ?? 0) + 1 }))
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const value = useMemo(
    () => ({ openPackages, enquireAbout, serviceRequest }),
    [openPackages, enquireAbout, serviceRequest],
  )

  return (
    <SiteActionsContext value={value}>
      {children}
      <Modal open={packagesOpen} onClose={closePackages} title="Download our photography packages" hideTitle className="max-w-4xl">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative hidden min-h-full md:block">
            <Image
              src={images.packageModal.src}
              alt={images.packageModal.alt}
              fill
              sizes="(min-width: 768px) 380px, 0px"
              className="rounded-l-xl object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 rounded-bl-xl bg-gradient-to-t from-foreground/85 to-transparent p-8 pt-24 text-background">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-background/75">2027 Collections</p>
              <p className="font-serif text-3xl leading-tight">Every package, every detail, in one beautiful guide.</p>
            </div>
          </div>
          <div className="flex flex-col gap-6 p-6 pt-14 sm:p-10">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Free brochure</p>
              <p className="font-serif text-3xl font-medium leading-tight text-balance sm:text-4xl" aria-hidden="true">
                Download our photography packages
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Share a few details and your PDF guide with services, sample collections and pricing will download
                instantly.
              </p>
            </div>
            <PackageDownloadForm onSuccess={closePackages} />
          </div>
        </div>
      </Modal>
    </SiteActionsContext>
  )
}
