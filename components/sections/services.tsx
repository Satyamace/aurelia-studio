import Image from 'next/image'
import { Reveal } from '@/components/motion/reveal'
import { ServiceActions } from '@/components/sections/service-actions'
import { SectionHeading } from '@/components/ui/section-heading'
import { services } from '@/data/services'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title={
            <>
              Six ways we tell <em className="italic">your</em> story
            </>
          }
        />
        <Reveal className="max-w-sm">
          <p className="text-base leading-relaxed text-muted-foreground">
            Every commission is shaped around you, with a dedicated lead photographer from first call to final album.
          </p>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <li key={service.slug}>
            <Reveal delay={(index % 3) * 0.1} className="h-full">
              <article className="group flex h-full flex-col gap-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/15"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    {service.startingPrice}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <h3 className="font-serif text-3xl font-medium leading-tight">{service.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">{service.description}</p>
                  <ServiceActions service={service.title} />
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
