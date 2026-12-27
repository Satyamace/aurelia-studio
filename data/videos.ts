/**
 * Sample films are royalty-free clips from Mixkit (https://mixkit.co/license/).
 * Replace `src` and `poster` with your own hosted films when ready.
 */
const mixkit = (id: number) => ({
  src: `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`,
  poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`,
})

export type StudioVideo = {
  id: string
  title: string
  category: string
  duration: string
  src: string
  poster: string
}

export const videos: StudioVideo[] = [
  { id: 'garden-vows', title: 'Garden Vows', category: 'Wedding Film', duration: '0:20', ...mixkit(40601) },
  { id: 'just-married', title: 'Just Married', category: 'Wedding Teaser', duration: '0:15', ...mixkit(40627) },
  { id: 'getting-ready', title: 'Getting Ready', category: 'Bridal Story', duration: '0:18', ...mixkit(40584) },
  { id: 'the-details', title: 'The Details', category: 'Event Highlights', duration: '0:14', ...mixkit(40593) },
]
