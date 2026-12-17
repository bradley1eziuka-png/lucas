import type { ReactNode } from "react";
import { GOOGLE_RATING, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

const STAR_YELLOW = "#FBBC04";

/** Multicolor Google "G" mark. */
export function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Google">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

/** Five filled Google-yellow stars. Decorative; the rating is stated in text next to it. */
export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span aria-hidden className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={className} fill={STAR_YELLOW}>
          <path d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

const AVATAR_COLORS = ["#1A73E8", "#188038", "#C5221F", "#E37400", "#7B1FA2", "#00796B"];

function Avatar({ name }: { name: string }) {
  const initials = name
    .replace(/[^A-Za-z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % AVATAR_COLORS.length;
  return (
    <span
      aria-hidden
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white"
      style={{ backgroundColor: AVATAR_COLORS[h] }}
    >
      {initials}
    </span>
  );
}

/**
 * Traditional Google-style review card. The Google logo only shows for reviews verified as
 * Google reviews (`review.source === "google"`); other testimonials get the same card without it.
 */
export function GoogleReviewCard({ review }: { review: Review }) {
  const isGoogle = review.source === "google";
  const name = review.displayName ?? review.name;
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-[#dadce0] bg-white p-6 text-[#202124] shadow-[0_1px_3px_rgba(60,64,67,0.15)]">
      <div className="flex items-start gap-3">
        <Avatar name={name} />
        <div className="min-w-0 flex-1">
          <figcaption className="truncate text-[15px] font-bold leading-tight">{name}</figcaption>
          <div className="mt-1.5">
            <Stars />
            <span className="sr-only">5 out of 5 stars</span>
          </div>
        </div>
        {isGoogle ? <GoogleLogo className="h-6 w-6 shrink-0" /> : null}
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[#3c4043]">
        {review.text}
      </blockquote>
    </figure>
  );
}

const pill =
  "inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#dadce0] bg-white px-4 py-2 text-sm text-[#202124] shadow-[0_1px_3px_rgba(60,64,67,0.18)]";

function BadgeShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const label = `${GOOGLE_RATING.rating.toFixed(1)} rating from ${GOOGLE_RATING.count} Google reviews`;
  if (GOOGLE_RATING.url) {
    return (
      <a
        href={GOOGLE_RATING.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (opens Google)`}
        className={cn(pill, "transition-shadow hover:shadow-md", className)}
      >
        {children}
      </a>
    );
  }
  return (
    <div role="group" aria-label={label} className={cn(pill, className)}>
      {children}
    </div>
  );
}

/** Rating pill. `section` reads "G 5.0 ★★★★★ Based on 10 Google reviews"; `hero` is more compact. */
export function GoogleRatingBadge({
  variant = "section",
  className,
}: {
  variant?: "section" | "hero";
  className?: string;
}) {
  const rating = GOOGLE_RATING.rating.toFixed(1);
  if (variant === "hero") {
    return (
      <BadgeShell className={cn("px-3 py-1.5 text-[13px]", className)}>
        <GoogleLogo className="h-[18px] w-[18px]" />
        <Stars className="h-3.5 w-3.5" />
        <span className="font-semibold">{rating} on Google</span>
        <span aria-hidden className="text-[#9aa0a6]">
          &middot;
        </span>
        <span className="text-[#5f6368]">{GOOGLE_RATING.count} Reviews</span>
      </BadgeShell>
    );
  }
  return (
    <BadgeShell className={className}>
      <GoogleLogo className="h-5 w-5" />
      <span className="text-base font-bold">{rating}</span>
      <Stars />
      <span className="text-[#5f6368]">Based on {GOOGLE_RATING.count} Google reviews</span>
    </BadgeShell>
  );
}
