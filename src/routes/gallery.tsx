import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead, BRAND_SHORT } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { Reveal } from "@/components/reveal";
import { HolidayGallery } from "@/components/holiday-gallery";
import { TransformationVideo } from "@/components/transformation-video";
import { TRANSFORMATION_VIDEO } from "@/lib/transformation-video";
import { FANS_VIDEO, WORK_GROUPS, workImageSrc, workImageSrcSet } from "@/lib/work-media";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead({
      title: `Home Photo Gallery | Cleaning in Bremen, IN | ${BRAND_SHORT}`,
      rawTitle: true,
      description:
        "Browse photos of homes in and around Bremen, Indiana from Lucas Property Solutions, from kitchens and bathrooms to dining and living rooms, plus handyman and property project photos.",
      path: "/gallery",
      image: business.gallery.images[0]?.src,
    }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="See the Difference a Clean Space Makes"
        description="A look at homes we've cleaned in and around Bremen, Indiana."
        image={business.gallery.images[0]?.src ?? business.images.servicesHero.src}
        imageAlt={business.gallery.images[0]?.alt ?? business.images.servicesHero.alt}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {business.gallery.isSample ? (
            <div className="mb-8 flex items-center justify-center gap-2">
              <span className="rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
                Sample Cleaning Gallery
              </span>
            </div>
          ) : null}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            <Reveal>
              <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-foreground shadow-sm break-inside-avoid">
                <TransformationVideo />
                <figcaption className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-md">
                  {TRANSFORMATION_VIDEO.label}
                </figcaption>
              </figure>
            </Reveal>
            {business.gallery.images.map((img, i) => (
              <Reveal key={img.src} delay={(i % 3) * 80}>
                <div className="group relative overflow-hidden rounded-2xl border border-border shadow-sm break-inside-avoid">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    width={1050}
                    height={1400}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-primary/0 opacity-0 transition-opacity duration-300 group-hover:bg-primary/10 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-xs font-medium text-white">{img.alt}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Handyman &amp; Property Work
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Photos From Our Handyman Projects
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              A look at fixtures, installations, and property work from our projects.
            </p>
          </div>
          <div className="flex flex-col gap-12">
            {WORK_GROUPS.map((group, gi) => (
              <div key={group.title}>
                <h3 className="mb-4 text-lg font-bold text-foreground">{group.title}</h3>
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
                  {group.images.map((img, i) => (
                    <Reveal key={img.id} delay={(i % 3) * 80}>
                      <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm break-inside-avoid">
                        <img
                          src={workImageSrc(img.id, 1100)}
                          srcSet={workImageSrcSet(img.id)}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          alt={img.alt}
                          loading="lazy"
                          width={img.width}
                          height={img.height}
                          className="h-auto w-full"
                        />
                        <figcaption className="px-4 py-3 text-sm font-medium text-foreground/80">
                          {img.caption}
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                  {gi === 0 ? (
                    <Reveal delay={160}>
                      <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm break-inside-avoid">
                        <div className="aspect-video">
                          <TransformationVideo video={FANS_VIDEO} />
                        </div>
                        <figcaption className="px-4 py-3 text-sm font-medium text-foreground/80">
                          {FANS_VIDEO.caption}
                        </figcaption>
                      </figure>
                    </Reveal>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Seasonal Home Styling &amp; Holiday Work
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              A look at seasonal home styling, holiday displays, and decorated spaces from our work.
            </p>
          </div>
          <HolidayGallery />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
