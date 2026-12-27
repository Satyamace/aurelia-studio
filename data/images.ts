/**
 * Central registry of every photograph used on the site.
 * Swap any URL here to replace an image everywhere it is used.
 * Remote photos are from Unsplash (https://unsplash.com/license).
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`

export type StudioImage = { src: string; alt: string }

export const images = {
  hero: {
    src: unsplash('1519741497674-611481863552'),
    alt: 'Bride and groom embracing outdoors in soft evening light',
  },
  aboutPrimary: {
    src: unsplash('1554048612-b6a482bc67e5'),
    alt: 'Photographer composing a shot with a professional camera',
  },
  aboutSecondary: {
    src: unsplash('1452587925148-ce544e77e70d'),
    alt: 'Vintage camera resting on a wooden table',
  },
  contact: {
    src: unsplash('1525258946800-98cfd641d0de'),
    alt: 'Close up of a bridal bouquet of peach and ivory roses',
  },
  packageModal: {
    src: unsplash('1606800052052-a08af7148866'),
    alt: 'Wedding couple holding hands during their ceremony',
  },

  wedding1: { src: unsplash('1511285560929-80b456fea0bc'), alt: 'Newlyweds sharing a quiet moment' },
  wedding2: { src: unsplash('1465495976277-4387d4b0b4c6'), alt: 'Couple walking hand in hand after their wedding' },
  wedding3: { src: unsplash('1606800052052-a08af7148866'), alt: 'Wedding couple holding hands during the ceremony' },
  wedding4: { src: unsplash('1583939003579-730e3918a45a'), alt: 'Bride in a lace gown portrait' },
  wedding5: { src: unsplash('1591604466107-ec97de577aff'), alt: 'Traditional Indian wedding ceremony details' },
  wedding6: { src: unsplash('1525258946800-98cfd641d0de'), alt: 'Bridal bouquet of peach and ivory roses' },
  wedding7: { src: unsplash('1537633552985-df8429e8048b'), alt: 'Bride and groom portrait at golden hour' },

  preWedding1: { src: unsplash('1529634806980-85c3dd6d34ac'), alt: 'Couple laughing together during a pre-wedding shoot' },
  preWedding2: { src: unsplash('1494774157365-9e04c6720e47'), alt: 'Couple embracing outdoors' },
  preWedding3: { src: unsplash('1516589178581-6cd7833ae3b2'), alt: 'Couple holding hands at sunset' },
  preWedding4: { src: unsplash('1518199266791-5375a83190b7'), alt: 'Couple forming a heart with their hands against the sky' },

  maternity1: { src: unsplash('1493894473891-10fc1e5dbd22'), alt: 'Expecting mother forming a heart with her hands over her belly' },
  maternity2: { src: '/images/maternity-golden-hour.png', alt: 'Expecting mother in an ivory gown in a wheat field at golden hour' },

  newborn1: { src: unsplash('1544126592-807ade215a0b'), alt: 'Newborn baby sleeping peacefully' },
  newborn2: { src: unsplash('1555252333-9f8e92e65df9'), alt: 'Tiny newborn feet peeking from a white blanket' },
  newborn3: { src: unsplash('1522771930-78848d9293e8'), alt: 'Baby in a cosy knitted bear suit' },
  newborn4: { src: unsplash('1515488042361-ee00e0ddd4e4'), alt: 'Toddler playing with soft toys on a white floor' },

  birthday1: { src: unsplash('1530103862676-de8c9debad1d'), alt: 'Birthday party balloons and decorations' },
  birthday2: { src: unsplash('1464349095431-e9a21285b5f3'), alt: 'Decorated birthday cake with candles' },
  birthday3: { src: unsplash('1558636508-e0db3814bd1d'), alt: 'Happy Birthday lettering on a dessert plate' },
  birthday4: { src: unsplash('1503454537195-1dcabb73ffb9'), alt: 'Smiling child with face paint at a birthday celebration' },

  event1: { src: unsplash('1511578314322-379afb476865'), alt: 'Guests at an elegant evening event' },
  event2: { src: unsplash('1492684223066-81342ee5ff30'), alt: 'Crowd celebrating at a live event' },
  event3: { src: unsplash('1540575467063-178a50c2df87'), alt: 'Speaker addressing a conference audience' },
  event4: { src: unsplash('1505236858219-8359eb29e329'), alt: 'Elegantly set banquet table' },

  avatarAnanya: { src: unsplash('1494790108377-be9c29b29330'), alt: 'Portrait of Ananya Mehta' },
  avatarRohan: { src: unsplash('1507003211169-0a1dd7228f2d'), alt: 'Portrait of Rohan Kapoor' },
  avatarSara: { src: unsplash('1438761681033-6461ffad8d80'), alt: 'Portrait of Sara Fernandes' },
  avatarVikram: { src: unsplash('1500648767791-00dcc994a43e'), alt: 'Portrait of Vikram Iyer' },
} satisfies Record<string, StudioImage>
