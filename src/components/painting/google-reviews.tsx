import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_CONFIG,
  HAS_VERIFIED_AGGREGATE,
  type GoogleReview,
} from "@/config/google-reviews";
import { cn } from "@/lib/utils";
import { GoogleG, Stars } from "./google-logo";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// Traditional white Google review card. All cards in a row stretch to the
// tallest one (the slide is a flex item and the card fills it).
function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_14px_-6px_rgba(0,0,0,0.18)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-white"
            aria-hidden="true"
          >
            {initials(review.name)}
          </span>
          <div>
            <figcaption className="font-display text-[0.95rem] font-bold leading-tight text-primary">
              {review.name}
            </figcaption>
            <Stars count={review.stars} className="mt-1.5" />
            <span className="sr-only">{review.stars} out of 5 stars on Google</span>
          </div>
        </div>
        <GoogleG className="size-6" />
      </div>
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-[#3C4043]">
        {review.text}
      </blockquote>
      {review.excerpt && (
        <p className="mt-4 text-xs font-medium text-[#70757A]">Excerpt from a Google review</p>
      )}
    </figure>
  );
}

const arrowClass =
  "flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

// Google reviews: rating pill, responsive carousel (3 / 2 / 1 cards), arrows,
// pagination dots, swipe and keyboard support. All review text is rendered in
// the server HTML (every slide is mounted), so it is readable without JS.
export function GoogleReviews() {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!api) return;
    setSnaps(api.scrollSnapList());
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api, update]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      api?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      api?.scrollNext();
    }
  };

  const { rating, reviewCount, profileUrl } = GOOGLE_REVIEWS_CONFIG;

  return (
    <div>
      {HAS_VERIFIED_AGGREGATE && (
        <div className="mt-10 flex justify-center">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary shadow-[0_6px_20px_-8px_rgba(0,0,0,0.5)]">
            <GoogleG className="size-5" />
            <span className="font-bold">{rating?.toFixed(1)}</span>
            <Stars />
            <span className="font-normal text-[#3C4043]">
              {reviewCount} Google {reviewCount === 1 ? "review" : "reviews"}
            </span>
          </p>
        </div>
      )}

      <div
        className="mt-10"
        role="region"
        aria-roledescription="carousel"
        aria-label="Google reviews"
        onKeyDown={onKeyDown}
      >
        <div
          ref={viewportRef}
          className="overflow-hidden px-1 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          tabIndex={0}
        >
          <div className="-ml-4 flex">
            {GOOGLE_REVIEWS.map((review, i) => (
              <div
                key={review.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${GOOGLE_REVIEWS.length}`}
                className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        {snaps.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              className={arrowClass}
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous reviews"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex items-center gap-2" role="group" aria-label="Choose reviews">
              {snaps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={`Go to reviews page ${i + 1}`}
                  aria-current={i === selected}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === selected ? "w-6 bg-accent" : "w-2 bg-white/30 hover:bg-white/50",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              className={arrowClass}
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="Next reviews"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>

      {profileUrl && (
        <p className="mt-6 text-center">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            <GoogleG className="size-4" />
            Read Our Google Reviews
          </a>
        </p>
      )}
    </div>
  );
}
