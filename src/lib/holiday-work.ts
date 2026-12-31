/**
 * Seasonal home styling & holiday photos supplied by the client (April).
 * Files are unmodified originals (byte-for-byte copies), including their
 * December text and snowflake overlays. Never resize, crop or recompress.
 */
export type HolidayPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const BASE = "/images/gallery/holiday-work";

// Display order: strongest full-room images first.
export const HOLIDAY_PHOTOS: HolidayPhoto[] = [
  {
    src: `${BASE}/holiday-dining-room.webp`,
    alt: "Holiday dining room with a long table set for a meal, gold bows on cane-back chairs, an evergreen garland centerpiece and lighted Christmas trees along the windows",
    caption: "Holiday dining room",
    width: 636,
    height: 1131,
  },
  {
    src: `${BASE}/holiday-living-room.webp`,
    alt: "Large living room with tall arched windows, a decorated Christmas tree, wrapped gifts on the coffee table and armchairs",
    caption: "Holiday living room",
    width: 636,
    height: 1131,
  },
  {
    src: `${BASE}/decorated-christmas-tree.webp`,
    alt: "Lighted Christmas tree with glass ornaments, tinsel and a star topper, with wrapped gifts on a green tree skirt",
    caption: "Decorated Christmas tree",
    width: 900,
    height: 1600,
  },
  {
    src: `${BASE}/poinsettia-arrangement.webp`,
    alt: "Red poinsettia plant in a woven basket on a hardwood floor beside a window",
    caption: "Poinsettia arrangement",
    width: 636,
    height: 1131,
  },
  {
    src: `${BASE}/nativity-display.webp`,
    alt: "Nativity scene with a wooden stable, figures, a camel and sheep on a wood cabinet beside a window",
    caption: "Nativity display",
    width: 900,
    height: 1600,
  },
  {
    src: `${BASE}/nativity-figurine.webp`,
    alt: "Painted baby figurine with a gold halo resting on paper shred on a round wooden table",
    caption: "Nativity figurine",
    width: 900,
    height: 1600,
  },
];
