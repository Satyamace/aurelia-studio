import { images, type StudioImage } from './images'

export const galleryCategories = [
  'All',
  'Wedding',
  'Pre-Wedding',
  'Maternity',
  'Newborn',
  'Birthday',
  'Events',
] as const

export type GalleryFilter = (typeof galleryCategories)[number]
export type GalleryCategory = Exclude<GalleryFilter, 'All'>

export type GalleryItem = StudioImage & {
  id: string
  category: GalleryCategory
  shape: 'portrait' | 'landscape' | 'square'
}

export const galleryItems: GalleryItem[] = [
  { id: 'w1', category: 'Wedding', shape: 'portrait', ...images.wedding4 },
  { id: 'pw1', category: 'Pre-Wedding', shape: 'landscape', ...images.preWedding1 },
  { id: 'm1', category: 'Maternity', shape: 'portrait', ...images.maternity2 },
  { id: 'n1', category: 'Newborn', shape: 'landscape', ...images.newborn1 },
  { id: 'w2', category: 'Wedding', shape: 'square', ...images.wedding2 },
  { id: 'b1', category: 'Birthday', shape: 'portrait', ...images.birthday2 },
  { id: 'e1', category: 'Events', shape: 'landscape', ...images.event2 },
  { id: 'pw2', category: 'Pre-Wedding', shape: 'portrait', ...images.preWedding2 },
  { id: 'w3', category: 'Wedding', shape: 'landscape', ...images.wedding5 },
  { id: 'n2', category: 'Newborn', shape: 'square', ...images.newborn2 },
  { id: 'b2', category: 'Birthday', shape: 'landscape', ...images.birthday3 },
  { id: 'm2', category: 'Maternity', shape: 'square', ...images.maternity1 },
  { id: 'e2', category: 'Events', shape: 'portrait', ...images.event3 },
  { id: 'w4', category: 'Wedding', shape: 'portrait', ...images.wedding7 },
  { id: 'pw3', category: 'Pre-Wedding', shape: 'square', ...images.preWedding4 },
  { id: 'n3', category: 'Newborn', shape: 'portrait', ...images.newborn3 },
  { id: 'b3', category: 'Birthday', shape: 'square', ...images.birthday4 },
  { id: 'w5', category: 'Wedding', shape: 'landscape', ...images.wedding6 },
  { id: 'e3', category: 'Events', shape: 'square', ...images.event4 },
  { id: 'n4', category: 'Newborn', shape: 'landscape', ...images.newborn4 },
  { id: 'pw4', category: 'Pre-Wedding', shape: 'portrait', ...images.preWedding3 },
  { id: 'w6', category: 'Wedding', shape: 'square', ...images.wedding3 },
]
