'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { testimonials } from '@/data/testimonials'
import { cn } from '@/lib/utils'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn('size-4', i < rating ? 'fill-gold text-gold' : 'text-muted-foreground/40')}
        />
      ))}
    </div>
  )
}

export function TestimonialCarousel() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1])
  const testimonial = testimonials[index]
  const count = testimonials.length

  const go = (step: number) => setState(([current]) => [(current + step + count) % count, step])

  const arrow =
    'flex size-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

  return (
    <div className="mx-auto mt-14 flex max-w-4xl flex-col items-center gap-10" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="relative w-full overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.figure
            key={testimonial.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            className="flex flex-col items-center gap-8 text-center"
          >
            <StarRating rating={testimonial.rating} />
            <blockquote className="font-serif text-2xl leading-snug text-balance text-foreground md:text-4xl md:leading-tight">
              {`"${testimonial.review}"`}
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <span className="relative size-14 overflow-hidden rounded-full bg-background">
                <Image src={testimonial.avatar.src} alt={testimonial.avatar.alt} fill sizes="56px" className="object-cover" />
              </span>
              <span className="flex flex-col items-start">
                <span className="font-semibold">{testimonial.name}</span>
                <span className="text-sm text-muted-foreground">{testimonial.occasion}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={arrow}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setState([i, i > index ? 1 : -1])}
              aria-label={`Show testimonial from ${item.name}`}
              aria-current={i === index}
              className="flex size-6 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-300',
                  i === index ? 'w-6 bg-foreground' : 'w-1.5 bg-foreground/30',
                )}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={arrow}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
