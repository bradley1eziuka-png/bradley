import { GOOGLE_REVIEWS_CONFIG, HAS_VERIFIED_AGGREGATE } from "@/config/google-reviews";
import { GoogleG, Stars } from "./google-logo";

// Compact trust badge shown above the hero H1; links to the reviews section.
// With a verified rating and count it reads "5.0 on Google · 5 Reviews";
// until then it shows the Google logo and "Customer reviews on Google" without
// any numbers or stars.
export function GoogleBadge() {
  const { rating, reviewCount } = GOOGLE_REVIEWS_CONFIG;
  return (
    <a
      href="#reviews"
      className="mb-4 inline-flex w-fit max-w-full items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-primary shadow-[0_6px_20px_-8px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={
        HAS_VERIFIED_AGGREGATE
          ? `${rating?.toFixed(1)} on Google, ${reviewCount} reviews. Read our reviews`
          : "Read our customer reviews on Google"
      }
    >
      <GoogleG className="size-[1.15rem]" />
      {HAS_VERIFIED_AGGREGATE ? (
        <>
          <Stars />
          <span>
            {rating?.toFixed(1)} on Google
            <span className="mx-1.5 text-primary/40" aria-hidden="true">
              ·
            </span>
            {reviewCount} {reviewCount === 1 ? "Review" : "Reviews"}
          </span>
        </>
      ) : (
        <span>Customer reviews on Google</span>
      )}
    </a>
  );
}
