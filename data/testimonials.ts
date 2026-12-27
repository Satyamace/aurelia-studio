import { images, type StudioImage } from './images'

export type Testimonial = {
  id: string
  name: string
  occasion: string
  rating: 1 | 2 | 3 | 4 | 5
  review: string
  avatar: StudioImage
}

export const testimonials: Testimonial[] = [
  {
    id: 'ananya',
    name: 'Ananya Mehta',
    occasion: 'Wedding, Udaipur',
    rating: 5,
    review:
      'We barely noticed the team on the day, yet they caught everything: my grandmother laughing during the haldi, our first look, the quiet minute before the pheras. Our album feels like reliving the whole weekend.',
    avatar: images.avatarAnanya,
  },
  {
    id: 'rohan',
    name: 'Rohan Kapoor',
    occasion: 'Pre-Wedding, Goa',
    rating: 5,
    review:
      'Neither of us is comfortable in front of a camera, but within ten minutes we forgot it was a shoot. The planning, the location scouting and the final edits were all handled beautifully.',
    avatar: images.avatarRohan,
  },
  {
    id: 'sara',
    name: 'Sara Fernandes',
    occasion: 'Maternity & Newborn',
    rating: 5,
    review:
      'The studio was warm, calm and completely baby-led. They were patient with every feed and nap, and the newborn portraits of our daughter are the most precious photographs we own.',
    avatar: images.avatarSara,
  },
  {
    id: 'vikram',
    name: 'Vikram Iyer',
    occasion: 'Corporate Event, Mumbai',
    rating: 5,
    review:
      'Professional, discreet and incredibly quick. We had edited highlights for our press release the same evening and the full gallery two days later. Already booked them for next year.',
    avatar: images.avatarVikram,
  },
]
