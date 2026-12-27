import { TestimonialCarousel } from '@/components/sections/testimonial-carousel'
import { SectionHeading } from '@/components/ui/section-heading'

export function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="reviews-title" eyebrow="Kind words" title="From the people we photographed" align="center" />
        <TestimonialCarousel />
      </div>
    </section>
  )
}
