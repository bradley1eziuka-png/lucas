import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { pageHead, BRAND_SHORT } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { Reveal } from "@/components/reveal";
import { REVIEWS_NOTE } from "@/components/reviews-section";
import { GoogleRatingBadge, GoogleReviewCard } from "@/components/google-review";
import { googleReviews, otherTestimonials } from "@/lib/reviews";

export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead({
      title: `Customer Testimonials for Cleaning in Bremen, IN | ${BRAND_SHORT}`,
      rawTitle: true,
      description:
        "Read what customers say about April's house cleaning: thorough, dependable, and above and beyond. Testimonials from Bremen, Indiana area homes.",
      path: "/reviews",
      image: business.images.reviewsHero.src,
    }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Cleaning That Makes a Difference"
        description="Customers describe April as thorough, dependable, and willing to go above and beyond."
        image={business.images.reviewsHero.src}
        imageAlt={business.images.reviewsHero.alt}
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">
              Google Reviews
            </h2>
            <GoogleRatingBadge />
          </div>
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
            {googleReviews.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 80} className="break-inside-avoid">
                <GoogleReviewCard review={r} />
              </Reveal>
            ))}
          </div>

          <h2 className="mb-10 mt-12 text-center text-balance text-2xl font-bold text-foreground sm:text-3xl">
            More Customer Testimonials
          </h2>
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
            {otherTestimonials.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 80} className="break-inside-avoid">
                <GoogleReviewCard review={r} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground">
            {REVIEWS_NOTE}
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
