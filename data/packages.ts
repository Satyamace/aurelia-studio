export type PhotographyPackage = {
  name: string
  price: string
  idealFor: string
  description: string
  inclusions: string[]
}

export const photographyPackages: PhotographyPackage[] = [
  {
    name: 'Essentials',
    price: 'INR 1,25,000',
    idealFor: 'Intimate weddings and single-day ceremonies',
    description:
      'Thoughtful coverage of one main event with a lead photographer, perfect for couples who want beautiful, honest images without the extras.',
    inclusions: [
      '8 hours of coverage with one lead photographer',
      '400+ hand-edited high-resolution images',
      'Private online gallery for 12 months',
      'Delivery within 4 weeks',
    ],
  },
  {
    name: 'Signature',
    price: 'INR 2,40,000',
    idealFor: 'Multi-day weddings with family rituals',
    description:
      'Our most loved collection. Two photographers and a cinematographer document every ritual across two days, plus a pre-wedding session.',
    inclusions: [
      '2 days of coverage, two photographers + one cinematographer',
      'Half-day pre-wedding session at a location of your choice',
      '800+ edited images and a 5 minute highlight film',
      '30 x 30 cm handcrafted linen album (40 pages)',
    ],
  },
  {
    name: 'Heirloom',
    price: 'INR 4,50,000',
    idealFor: 'Destination and large-format celebrations',
    description:
      'A complete storytelling experience with a dedicated team, creative direction, documentary film and archival-quality print products.',
    inclusions: [
      'Up to 4 days of coverage with a team of five',
      'Pre-wedding shoot with styling and travel planning',
      'Feature-length wedding film plus teaser and reels',
      'Two heirloom albums and a framed fine-art print',
    ],
  },
  {
    name: 'Portrait Sessions',
    price: 'From INR 18,000',
    idealFor: 'Maternity, newborn and birthday portraits',
    description:
      'Calm, guided sessions in our Bandra studio or at your home, designed around your family and the little ones.',
    inclusions: [
      '2 to 3 hour session with wardrobe and props',
      '40 hand-edited images in a private gallery',
      'Optional add-on: printed keepsake box',
      'Delivery within 2 weeks',
    ],
  },
]
