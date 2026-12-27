import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { SiteActionsProvider } from '@/components/providers/site-actions'
import { Contact } from '@/components/sections/contact'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { Highlights } from '@/components/sections/highlights'
import { Services } from '@/components/sections/services'
import { Testimonials } from '@/components/sections/testimonials'
import { Videos } from '@/components/sections/videos'

export default function HomePage() {
  return (
    <SiteActionsProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Highlights />
        <Videos />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </SiteActionsProvider>
  )
}
