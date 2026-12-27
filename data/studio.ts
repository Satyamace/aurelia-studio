export const studio = {
  name: 'Aurelia Studio',
  shortName: 'Aurelia',
  tagline: 'Fine-art wedding & portrait photography',
  description:
    'A Mumbai-based photography studio crafting honest, editorial imagery of weddings, families and celebrations since 2014.',
  intro:
    'Aurelia Studio is an independent team of photographers and filmmakers based in Mumbai. For over a decade we have documented weddings, growing families and milestone celebrations across India and abroad. Our approach is quiet and unhurried: we guide when it helps, step back when it matters, and deliver images that feel as true in thirty years as they do today.',
  founded: 2014,
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'hello@aureliastudio.in',
  address: '2nd Floor, 14 Pali Hill Road, Bandra West, Mumbai 400050',
  hours: 'Tuesday to Sunday, 10:00 - 19:00',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos', href: '#videos' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const
