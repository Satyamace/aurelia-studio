import { ArrowUpRight } from 'lucide-react'
import { navLinks, studio } from '@/data/studio'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <a href="#home" className="flex flex-col leading-none">
            <span className="font-serif text-4xl font-medium">{studio.shortName}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-background/60">Studio</span>
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-background/70">{studio.description}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-background/60">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-background/85 transition-colors hover:text-background hover:underline underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-background/60">Contact</h2>
          <address className="flex flex-col gap-2 text-sm not-italic leading-relaxed text-background/85">
            <a href={studio.phoneHref} className="hover:underline underline-offset-4">
              {studio.phone}
            </a>
            <a href={`mailto:${studio.email}`} className="hover:underline underline-offset-4">
              {studio.email}
            </a>
            <span>{studio.address}</span>
          </address>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-background/60">Follow</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {studio.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-background/85 transition-colors hover:text-background"
                >
                  {social.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-background/60 sm:flex-row sm:justify-between md:px-8">
          <p>
            &copy; {year} {studio.name}. All rights reserved.
          </p>
          <p>Photography from Unsplash &middot; Sample films from Mixkit</p>
        </div>
      </div>
    </footer>
  )
}
