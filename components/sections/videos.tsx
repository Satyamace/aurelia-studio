import { VideoShowcase } from '@/components/sections/video-showcase'
import { SectionHeading } from '@/components/ui/section-heading'

export function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="bg-foreground py-24 text-background md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="videos-title"
          eyebrow="Films"
          title="Motion that holds the feeling"
          description="Alongside our photography, our cinematographers craft highlight films and teasers that carry the music, laughter and movement of the day."
          tone="light"
        />
        <VideoShowcase />
      </div>
    </section>
  )
}
