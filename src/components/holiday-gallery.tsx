import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/reveal";
import { HOLIDAY_PHOTOS } from "@/lib/holiday-work";

/**
 * Seasonal Home Styling & Holiday Work grid with a lightbox.
 * Photos are unmodified originals: they are only ever fitted with CSS
 * (object-contain), never cropped.
 */
export function HolidayGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex === null ? null : (HOLIDAY_PHOTOS[openIndex] ?? null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HOLIDAY_PHOTOS.map((photo, i) => (
          <Reveal key={photo.src} delay={(i % 3) * 80}>
            <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`View larger: ${photo.caption}`}
                className="block w-full cursor-zoom-in bg-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={photo.width}
                  height={photo.height}
                  className="mx-auto aspect-[9/16] w-full object-contain"
                />
              </button>
              <figcaption className="px-4 py-3 text-sm font-medium text-foreground/80">
                {photo.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => (o ? undefined : setOpenIndex(null))}>
        <DialogContent className="flex max-h-[96vh] w-[calc(100vw-1rem)] max-w-xl flex-col gap-2 p-3 sm:p-4">
          {active ? (
            <>
              <DialogTitle className="pr-8 text-base">{active.caption}</DialogTitle>
              <DialogDescription className="sr-only">{active.alt}</DialogDescription>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-secondary/40">
                <img
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  className="max-h-[82vh] w-auto max-w-full object-contain"
                />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
