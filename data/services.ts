import { images, type StudioImage } from './images'

export const serviceTitles = [
  'Wedding Photography',
  'Pre-Wedding Photography',
  'Maternity Photography',
  'Newborn Baby Photography',
  'Birthday Photography',
  'Event Photography',
] as const

export type ServiceTitle = (typeof serviceTitles)[number]

export type Service = {
  slug: string
  title: ServiceTitle
  description: string
  startingPrice: string
  image: StudioImage
}

export const services: Service[] = [
  {
    slug: 'wedding',
    title: 'Wedding Photography',
    description:
      'Full-day documentary coverage of your ceremonies, rituals and the small in-between moments, delivered as a hand-edited heirloom collection.',
    startingPrice: 'From INR 1,25,000',
    image: images.wedding1,
  },
  {
    slug: 'pre-wedding',
    title: 'Pre-Wedding Photography',
    description:
      'A relaxed, location-led session that tells the story of the two of you before the big day, styled with our creative team.',
    startingPrice: 'From INR 45,000',
    image: images.preWedding3,
  },
  {
    slug: 'maternity',
    title: 'Maternity Photography',
    description:
      'Gentle, light-filled portraits that celebrate this season of anticipation, in studio or outdoors with gowns provided.',
    startingPrice: 'From INR 18,000',
    image: images.maternity1,
  },
  {
    slug: 'newborn',
    title: 'Newborn Baby Photography',
    description:
      'Safe, baby-led sessions in our warm studio within the first weeks, capturing the tiny details that change so quickly.',
    startingPrice: 'From INR 18,000',
    image: images.newborn1,
  },
  {
    slug: 'birthday',
    title: 'Birthday Photography',
    description:
      'Candid coverage of first birthdays and milestone parties, from cake smash to the last dance, with decor details included.',
    startingPrice: 'From INR 22,000',
    image: images.birthday1,
  },
  {
    slug: 'event',
    title: 'Event Photography',
    description:
      'Discreet, fast-turnaround coverage for corporate gatherings, launches and private celebrations, ready for press and social.',
    startingPrice: 'From INR 35,000',
    image: images.event1,
  },
]
