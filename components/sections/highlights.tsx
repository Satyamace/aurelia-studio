import Image from 'next/image'
import { Reveal } from '@/components/motion/reveal'
import { Counter } from '@/components/sections/counter'
import { SectionHeading } from '@/components/ui/section-heading'
import { images } from '@/data/images'
import { studio } from '@/data/studio'

const highlights = [
  { value: new Date().getFullYear() - studio.founded, suffix: '+', label: 'Years of experience' },
  { value: 850, suffix: '+', label: 'Weddings captured' },
  { value: 2400, suffix: '+', label: 'Happy clients' },
  { value: 18, suffix: '', label: 'Photographers & filmmakers' },
]

export function Highlights() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pb-16 pr-10 sm:pr-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
            <Image
              src={images.aboutPrimary.src}
              alt={images.aboutPrimary.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-2/5 overflow-hidden rounded-md border-8 border-background bg-secondary">
            <Image
              src={images.aboutSecondary.src}
              alt={images.aboutSecondary.alt}
              fill
              sizes="(min-width: 1024px) 18vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-12">
          <SectionHeading
            id="about-title"
            eyebrow="About the studio"
            title="A decade of quiet, considered storytelling"
            description={studio.intro}
          />
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-10">
            {highlights.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.1} className="flex flex-col-reverse gap-2">
                <dt className="text-sm leading-snug text-muted-foreground">{item.label}</dt>
                <dd className="font-serif text-5xl font-medium leading-none text-foreground md:text-6xl">
                  <Counter value={item.value} />
                  <span className="text-gold">{item.suffix}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
