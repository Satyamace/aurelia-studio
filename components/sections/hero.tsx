import Image from 'next/image'
import { HeroActions } from '@/components/sections/hero-actions'
import { Reveal } from '@/components/motion/reveal'
import { images } from '@/data/images'
import { studio } from '@/data/studio'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_35%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-foreground/85 via-foreground/35 to-foreground/30" />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pb-14 pt-32 text-background md:px-8 md:pb-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-7">
          <Reveal delay={0.1}>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-background/85">
              <span aria-hidden="true" className="h-px w-10 bg-background/70" />
              Est. {studio.founded} &middot; Mumbai
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <h1 id="hero-title" className="font-serif text-5xl font-medium leading-[0.95] text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Stories told in light, <em className="font-normal italic">kept for a lifetime.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="max-w-xl text-base leading-relaxed text-background/85 text-pretty md:text-lg">
              Editorial wedding, family and celebration photography for people who want honest, timeless images,
              crafted by a small team that cares about every frame.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <HeroActions />
          </Reveal>
        </div>

        <Reveal delay={0.65} className="hidden lg:block">
          <dl className="flex flex-col gap-1 border-l border-background/40 pl-6 text-sm text-background/85">
            <dt className="text-xs font-semibold uppercase tracking-[0.28em] text-background/70">Now booking</dt>
            <dd className="font-serif text-3xl text-background">2027 Season</dd>
            <dd className="max-w-[14rem] leading-relaxed">Limited wedding dates available across India and abroad.</dd>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
