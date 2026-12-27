import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import { ContactForm } from '@/components/forms/contact-form'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { images } from '@/data/images'
import { studio } from '@/data/studio'

const details = [
  { icon: Phone, label: 'Call us', value: studio.phone, href: studio.phoneHref },
  { icon: Mail, label: 'Email', value: studio.email, href: `mailto:${studio.email}` },
  { icon: MapPin, label: 'Studio', value: studio.address },
  { icon: Clock, label: 'Hours', value: studio.hours },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let us hear about your day"
            description="Share a few details and we will reply with availability, ideas and a tailored quote."
          />
          <Reveal>
            <ul className="flex flex-col gap-6">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-gold">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
                    {href ? (
                      <a href={href} className="leading-relaxed underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      <span className="leading-relaxed">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="relative hidden aspect-[16/10] overflow-hidden rounded-md bg-secondary lg:block">
            <Image src={images.contact.src} alt={images.contact.alt} fill sizes="35vw" className="object-cover" />
          </Reveal>
        </div>

        <Reveal className="rounded-lg border border-border bg-card p-6 sm:p-10">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
