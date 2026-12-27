'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useEffect } from 'react'
import { Modal } from '@/components/ui/modal'
import type { GalleryItem } from '@/data/gallery'

type LightboxProps = {
  items: GalleryItem[]
  index: number | null
  onChange: (index: number | null) => void
}

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const open = index !== null && index < items.length
  const item = open ? items[index] : null
  const count = items.length

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onChange(((index ?? 0) + 1) % count)
      if (event.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + count) % count)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, count, onChange])

  const navButton =
    'flex size-12 shrink-0 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-background/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

  return (
    <Modal
      open={open}
      onClose={() => onChange(null)}
      title={item ? `Photo preview: ${item.alt}` : 'Photo preview'}
      hideTitle
      variant="dark"
      className="flex h-[100svh] max-h-[100svh] max-w-6xl flex-col justify-center gap-4 px-4 py-16 sm:h-auto sm:px-16"
    >
      {item && (
        <>
          <div className="relative h-[70svh] w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={() => onChange((index! - 1 + count) % count)} aria-label="Previous photo" className={navButton}>
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-col items-center gap-1 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-background/70">{item.category}</p>
              <p className="font-serif text-lg leading-snug text-pretty">{item.alt}</p>
              <p className="text-xs text-background/60" aria-live="polite">
                {index! + 1} / {count}
              </p>
            </div>
            <button type="button" onClick={() => onChange((index! + 1) % count)} aria-label="Next photo" className={navButton}>
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </Modal>
  )
}
