// Customer reviews and testimonials, transcribed from the promotional graphics supplied by
// the client. Only entries with source "google" are presented as Google reviews: those are
// the reviewers the client confirmed appear on the Google Business Profile. Every other
// entry is a testimonial and never gets a Google logo or counts toward the Google rating.
// Review text is exactly as supplied; never edit, shorten, or add to it.

import { business } from "./business";

/**
 * Google Business Profile rating, stored centrally. Update `count` only after verifying the
 * new number on the Google profile; the site never fetches or scrapes Google.
 * The link comes from `business.googleBusinessProfileUrl`. While that is blank the badges
 * are not clickable (no link is invented).
 */
export const GOOGLE_RATING = {
  rating: 5.0,
  count: 10,
  url: business.googleBusinessProfileUrl,
};

export type ReviewSource = "google" | "testimonial";

export type Review = {
  /** Name as it appears in service-page lookups. */
  name: string;
  text: string;
  /** Where the review is verified to come from. Defaults to "testimonial". */
  source?: ReviewSource;
  /** Reviewer name as shown on Google cards (full name as confirmed by the client). */
  displayName?: string;
};

export const reviews: Review[] = [
  {
    name: "Dawn C.",
    source: "google",
    displayName: "Dawn Campbell",
    text: "April is fantastic, does such a great job cleaning and gets all the little nooks and crannies!",
  },
  {
    name: "Jennifer K.",
    source: "google",
    displayName: "Jennifer Kester",
    text: "It was fun and exhausting all at the same time. Trying to purge things really made me think and take stuff from where it was to where it belonged lol.",
  },
  {
    name: "Christie A.",
    source: "google",
    displayName: "Christie Albright",
    text: "Highly recommend! I've never had a cleaning service go above and beyond and clean things I wasn't even expecting. She is very thorough and genuinely cares about her work — your home!",
  },
  {
    name: "Kaitlyn J.",
    source: "google",
    displayName: "Kaitlyn Jones",
    text: "I am so HAPPY that I was connected with April! I cannot tell you the relief that I felt when I got home from work and saw the results!",
  },
  { name: "Elizabeth E.", source: "google", text: "Friendly and great work." },
  {
    name: "Steven W.",
    source: "google",
    displayName: "Steven Weaver",
    text: "We love April's cleaning. She has a great attitude and enjoys her work! You can't go wrong with April's!",
  },
  {
    name: "Debbie M.",
    source: "google",
    displayName: "Debbie McMann",
    text: "Every detail of your house smells and looks great. From the start of your services you will be pleased!",
  },
  {
    name: "Clifford H.",
    text: "April did a great job cleaning my 100 year old father's house that hadn't been cleaned in over a year. Looked great when she was done!",
  },
  {
    name: "Sharon M.",
    text: "Excellent job! Went above and beyond what I expected! Highly recommend.",
  },
  {
    name: "Patricia V.",
    text: "Sweetheart lady. If you want the best cleaning possible give April a call. She leaves nothing undone and works every single minute she is scheduled.",
  },
  {
    name: "Peggy H.",
    text: "April does a fantastic job! Our hardwood floors, kitchen, and bathrooms have never looked better!",
  },
  {
    name: "Patty S.",
    text: "April is very upbeat and energetic, she does a thorough job and makes the house sparkle.",
  },
  {
    name: "Beth S.",
    text: "April is a dynamo. I hired her to help sort boxes of paperwork and stuff collected over the years. She has gone way beyond this and is transforming our whole home.",
  },
  {
    name: "Karen M.",
    text: "April is the real deal!!! Very responsive, and dependable!! She went above and beyond cleaning a house that I needed to sell that was in rough shape. She exceeded my expectations!",
  },
];

/** Google reviews featured on the homepage carousel (written reviews with meaningful text). */
const FEATURED = ["Christie A.", "Kaitlyn J.", "Dawn C.", "Steven W.", "Debbie M.", "Jennifer K."];
/** Looks up existing testimonials by reviewer name (used on service pages). Unknown names are skipped. */
export function reviewsByName(names: string[] | undefined): Review[] {
  return (names ?? [])
    .map((n) => reviews.find((r) => r.name === n))
    .filter((r): r is Review => !!r);
}

export const featuredReviews: Review[] = FEATURED.map((n) =>
  reviews.find((r) => r.name === n),
).filter((r): r is Review => !!r);

export const googleReviews: Review[] = reviews.filter((r) => r.source === "google");
export const otherTestimonials: Review[] = reviews.filter((r) => r.source !== "google");
