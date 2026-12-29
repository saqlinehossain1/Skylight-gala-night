/**
 * Every picture and video on the site is one slot here.
 * To replace one: put the new file in photos/venue/ or photos/food package/, change that slot's `src`
 * and crops, set `status: 'venue'`, then run `npm run media`.
 * A crop is [x, y, width, height] in the source file's own pixels.
 */
export type Crop = [number, number, number, number]
type Status = 'venue' | 'stock' | 'demo'
type Cut = { crop?: Crop; widths: number[] }

export type ImageSlot = {
  kind: 'image'; src: string; status: Status; alt: string
  phone: Cut; desktop?: Cut
  /** Gentle light and colour correction. 1 means unchanged. */
  tone?: { brightness?: number; saturation?: number }
}
export type VideoSlot = {
  kind: 'video'; src: string; status: Status; alt: string
  start: number; seconds: number
  phone: { crop: Crop }
  /** The computer version can use its own clip. */
  desktop: { crop: Crop; src?: string; start?: number }
}

const venue = 'urban brew bistro/'
const fresh = 'photos/venue/'
const food = 'photos/food package/'
const stock = 'media-src/stock/'

export const media: Record<string, ImageSlot | VideoSlot> = {
  hero: {
    kind: 'image', status: 'venue',
    src: venue + '622802274_122119787127125683_7785769953544952751_n.jpg',
    alt: 'Urban Brew & Bistro at night, its rooftop edge traced in warm LED light with a red sign at the corner',
    // The LED drawing in index.html is traced over these two crops. Re-trace it if they change.
    phone: { crop: [396, 384, 1180, 1152], widths: [780, 1180] },
    desktop: { crop: [0, 0, 2048, 1536], widths: [1440, 2048] },
  },
  'rooftop-1': {
    kind: 'image', status: 'venue', src: fresh + 'IMG_9841.JPG.jpeg',
    alt: 'The rooftop at night: tables, palms and purple light along the railing, with the red venue sign glowing behind',
    phone: { crop: [300, 650, 3300, 2200], widths: [760, 1400] },
  },
  'rooftop-2': {
    kind: 'image', status: 'venue', src: fresh + 'IMG_9844.JPG.jpeg',
    alt: 'The painted Urban Brew & Bistro mural with a white garden bench in front',
    phone: { crop: [0, 400, 4032, 2550], widths: [760, 1400] },
  },
  'rooftop-3': {
    kind: 'image', status: 'venue', src: fresh + 'IMG_9840.JPG.jpeg',
    alt: 'White leaf drawings on a dark wall, edged with LED light',
    phone: { crop: [900, 0, 2100, 2800], widths: [420, 760] },
  },
  'rooftop-4': {
    kind: 'image', status: 'venue', src: fresh + 'IMG_9843.JPG.jpeg',
    alt: 'A rooftop table with gold zigzag legs beside a white garden bench',
    phone: { crop: [300, 900, 2500, 2100], widths: [420, 760] },
  },
  plan: {
    kind: 'image', status: 'venue', src: fresh + 'IMG_5448.JPG.jpeg',
    alt: 'A bright bulb over the dark rooftop, with a gold leaf drawing on the wall',
    phone: { crop: [700, 60, 836, 900], widths: [836] },
    desktop: { crop: [0, 0, 1536, 1024], widths: [1100, 1536] },
  },
  'bbq-video': {
    kind: 'video', status: 'demo', src: stock + 'v34355143.mp4',
    alt: 'Chicken browning on skewers over glowing coals',
    start: 0, seconds: 7,
    phone: { crop: [0, 0, 2160, 3840] }, desktop: { crop: [0, 1560, 2160, 1215] },
  },
  'plate-chicken': {
    kind: 'image', status: 'venue', src: food + 'IMG_9834.JPG.jpeg',
    alt: 'Charred chicken leg pieces on a hot grill',
    phone: { crop: [60, 420, 1080, 1080], widths: [480, 900] },
  },
  'plate-tikka': {
    kind: 'image', status: 'venue', src: food + 'tikka-kabab.jpg',
    alt: 'Charred chicken tikka kababs on sticks with red pepper',
    phone: { crop: [60, 270, 880, 880], widths: [480, 880] },
  },
  'plate-paratha': {
    kind: 'image', status: 'venue', src: food + 'IMG_9837.JPG.jpeg',
    alt: 'A golden paratha with butter and herbs',
    phone: { crop: [60, 240, 660, 660], widths: [420, 660] },
  },
  'dip-mayo': {
    kind: 'image', status: 'venue', src: food + 'IMG_9832.JPG.jpeg',
    alt: 'A cup of creamy orange dip',
    phone: { crop: [40, 90, 410, 410], widths: [300, 410] },
  },
  'dip-chili': {
    kind: 'image', status: 'venue', src: food + 'IMG_9827.JPG.jpeg',
    alt: 'A bowl of red chili dip',
    phone: { crop: [20, 380, 700, 700], widths: [300, 480] },
  },
  'dip-burhani': {
    kind: 'image', status: 'venue', src: food + 'IMG_9831.JPG.jpeg',
    alt: 'A cup of white dip with cucumber and mint',
    phone: { crop: [60, 420, 680, 680], widths: [300, 480] },
  },
  'plate-drink': {
    kind: 'image', status: 'venue', src: food + 'IMG_9839.JPG.jpeg',
    alt: 'An iced green drink with lime and mint',
    phone: { crop: [40, 60, 680, 680], widths: [420, 680] },
  },
  'plate-pan': {
    kind: 'image', status: 'venue', src: food + 'IMG_9835.JPG.jpeg',
    alt: 'A pan of roasted chicken legs and flaky paratha',
    phone: { crop: [0, 0, 1077, 1077], widths: [480, 900] },
  },
  'music-video': {
    kind: 'video', status: 'demo', src: stock + 'v4142302.mp4',
    alt: 'Hands playing an acoustic guitar in blue stage light',
    start: 2, seconds: 7,
    phone: { crop: [420, 0, 810, 1080] }, desktop: { crop: [0, 0, 1920, 1080] },
  },
  'midnight-video': {
    kind: 'video', status: 'demo', src: stock + 'v10228856.mp4',
    alt: 'Fireworks filling the night sky',
    start: 1, seconds: 6,
    phone: { crop: [0, 0, 720, 1280] }, desktop: { crop: [0, 0, 1920, 1080], src: stock + 'v17735952.mp4', start: 9 },
  },
  'find-us': {
    kind: 'image', status: 'venue',
    src: venue + '661220518_122128471767125683_5725296069531178105_n.jpg',
    alt: 'View from the rooftop corner: the red venue sign, rope lights and the street below',
    phone: { crop: [420, 0, 1000, 785], widths: [640, 1000] },
    desktop: { crop: [0, 0, 1536, 785], widths: [1100, 1536] },
  },
}
