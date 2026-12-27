'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Lightbox } from '@/components/sections/lightbox'
import { galleryCategories, galleryItems, type GalleryFilter } from '@/data/gallery'
import { cn } from '@/lib/utils'

const shapeClasses = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
} as const

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const visibleItems = useMemo(
    () => (filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  )

  return (
    <div className="mt-12 flex flex-col gap-10">
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0"
      >
        {galleryCategories.map((category) => {
          const active = category === filter
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category)}
              className={cn(
                'relative h-10 shrink-0 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active ? 'text-primary-foreground' : 'text-foreground hover:bg-secondary',
              )}
            >
              {active && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleItems.length} photographs{filter === 'All' ? '' : ` in ${filter}`}
      </p>

      <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleItems.map((item, index) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full overflow-hidden rounded-md bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className={cn('relative block w-full', shapeClasses[item.shape])}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-foreground/70 via-transparent to-transparent p-4 text-left text-background opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-background/80">{item.category}</span>
                    <span className="font-serif text-lg leading-snug">{item.alt}</span>
                  </span>
                  <Expand className="size-5 shrink-0" />
                </span>
                <span className="sr-only">Open photo: {item.alt}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={visibleItems} index={activeIndex} onChange={setActiveIndex} />
    </div>
  )
}
