import { GalleryGrid } from '@/components/sections/gallery-grid'
import { SectionHeading } from '@/components/ui/section-heading'

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow="Portfolio"
          title="Moments from our recent work"
          description="A selection of frames from weddings, sessions and celebrations. Filter by story and tap any photograph to view it in full."
          align="center"
        />
        <GalleryGrid />
      </div>
    </section>
  )
}
