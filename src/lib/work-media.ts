/**
 * Client-supplied handyman and property project media (photos and one video).
 * Originals stay in the client's "New images" folder; the site uses resized WebP copies in
 * /public/images/work (640 px and 1100 px wide) and a silent MP4 copy of the video.
 *
 * Alt text and captions describe only what is visible. They do not name a service performed,
 * a location, or a result, because the client has not supplied those details.
 */

export interface WorkImage {
  /** File name stem in /public/images/work; "-640.webp" and "-1100.webp" are appended. */
  id: string;
  alt: string;
  caption: string;
  /** Width / height of the original, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
}

export interface WorkGroup {
  title: string;
  images: WorkImage[];
}

const dir = "/images/work/";
export const workImageSrc = (id: string, w: 640 | 1100) => `${dir}${id}-${w}.webp`;
export const workImageSrcSet = (id: string) =>
  `${workImageSrc(id, 640)} 640w, ${workImageSrc(id, 1100)} 1100w`;

export const WORK_IMAGES = {
  outlet: {
    id: "outlet-cover-plate",
    alt: "White electrical outlet with a cover plate on a navy blue wall above white baseboard",
    caption: "Outlet and cover plate",
    width: 1536,
    height: 2048,
  },
  vent: {
    id: "wall-vent-grille",
    alt: "White metal vent grille with three louvered sections mounted on a light wall",
    caption: "Vent grille",
    width: 1536,
    height: 2048,
  },
  archStone: {
    id: "brick-arch-stone-column",
    alt: "Brick arch beside a stone column under a covered entry, with a shrub and sky beyond",
    caption: "Brick arch and stone column at an entry",
    width: 1152,
    height: 2048,
  },
  archEntry: {
    id: "brick-arch-covered-entry",
    alt: "Underside of a brick arch beneath a covered entry, with neighboring houses in the distance",
    caption: "Brick arch at a covered entry",
    width: 1152,
    height: 2048,
  },
  mortar: {
    id: "mortar-brick-wall-closeup",
    alt: "Close-up of mortar between bricks where the brickwork meets a white wall",
    caption: "Mortar and brickwork, close-up",
    width: 1536,
    height: 2048,
  },
} satisfies Record<string, WorkImage>;

/** Gallery page groups, in display order. Only groups the photos actually support. */
export const WORK_GROUPS: WorkGroup[] = [
  {
    title: "Fixtures & Installations",
    images: [WORK_IMAGES.outlet, WORK_IMAGES.vent],
  },
  {
    title: "Exterior Property Projects",
    images: [WORK_IMAGES.archStone, WORK_IMAGES.archEntry, WORK_IMAGES.mortar],
  },
];

/** The three photos shown in the homepage preview. */
export const HOME_WORK_IMAGES: WorkImage[] = [
  WORK_IMAGES.archStone,
  WORK_IMAGES.outlet,
  WORK_IMAGES.mortar,
];

/**
 * Ceiling fans with integrated lights, running. Landscape 1280x720, H.264, 3.7 seconds,
 * about 0.8 MB. The audio track of the original (near-silent room noise) was removed.
 */
export const FANS_VIDEO = {
  src: "/videos/ceiling-fans-in-operation.mp4",
  poster: "/images/work/ceiling-fans-poster.webp",
  width: 1280,
  height: 720,
  caption: "Ceiling fans with lights, running",
  description:
    "Two ceiling fans with built-in lights running in a room with a dark blue accent wall.",
};
