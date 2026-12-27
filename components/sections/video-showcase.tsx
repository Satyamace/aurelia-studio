'use client'

import { Play } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { Modal } from '@/components/ui/modal'
import { videos, type StudioVideo } from '@/data/videos'
import { cn } from '@/lib/utils'

function VideoCard({ video, featured, onPlay }: { video: StudioVideo; featured?: boolean; onPlay: () => void }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group flex w-full flex-col gap-4 text-left focus-visible:outline-none"
    >
      <span
        className={cn(
          'relative block w-full overflow-hidden rounded-md bg-background/10 ring-offset-2 ring-offset-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring',
          featured ? 'aspect-[16/10]' : 'aspect-video',
        )}
      >
        <Image
          src={video.poster}
          alt=""
          fill
          sizes={featured ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 30vw, 100vw'}
          className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-foreground/25 transition-colors duration-500 group-hover:bg-foreground/10" />
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-xl transition-transform duration-500 group-hover:scale-110',
            featured ? 'size-20' : 'size-14',
          )}
        >
          <Play className={cn('translate-x-0.5 fill-current', featured ? 'size-7' : 'size-5')} />
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-foreground/70 px-2.5 py-1 text-xs font-medium text-background">
          {video.duration}
        </span>
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-background/60">{video.category}</span>
        <span className={cn('font-serif font-medium leading-tight', featured ? 'text-3xl' : 'text-2xl')}>
          {video.title}
          <span className="sr-only"> - play video</span>
        </span>
      </span>
    </button>
  )
}

export function VideoShowcase() {
  const [active, setActive] = useState<StudioVideo | null>(null)
  const [featured, ...rest] = videos

  return (
    <>
      <div className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
        <Reveal>
          <VideoCard video={featured} featured onPlay={() => setActive(featured)} />
        </Reveal>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
          {rest.slice(0, 2).map((video, index) => (
            <li key={video.id}>
              <Reveal delay={0.1 + index * 0.1}>
                <VideoCard video={video} onPlay={() => setActive(video)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {rest[2] && (
        <Reveal className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <VideoCard video={rest[2]} onPlay={() => setActive(rest[2])} />
          <div className="flex flex-col justify-center gap-3 border-t border-background/20 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0 lg:col-span-2">
            <p className="font-serif text-2xl italic leading-snug text-background/90 text-pretty md:text-3xl">
              {'"We film the way we photograph: patiently, honestly and with the music of the day in mind."'}
            </p>
            <p className="text-sm text-background/60">Our cinematography team</p>
          </div>
        </Reveal>
      )}

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active ? `${active.title} - ${active.category}` : 'Video player'}
        hideTitle
        variant="dark"
        className="max-w-5xl px-4 pt-16 pb-6 sm:px-0"
      >
        {active && (
          <div className="flex flex-col gap-4">
            <video
              key={active.id}
              src={active.src}
              poster={active.poster}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full rounded-md bg-foreground"
            >
              Your browser does not support embedded video playback.
            </video>
            <div className="flex flex-col gap-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-background/60">{active.category}</p>
              <p className="font-serif text-2xl">{active.title}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
