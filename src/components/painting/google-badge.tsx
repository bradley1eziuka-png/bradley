import { GOOGLE_REVIEWS_CONFIG, HAS_VERIFIED_AGGREGATE } from "@/config/google-reviews";
import { GoogleG, Stars } from "./google-logo";

// Translucent Google rating badge shown between the hero eyebrow and the H1; it
// scrolls to the reviews section. Data comes from src/config/google-reviews.ts,
// the same source as the reviews section. With a verified rating and count it
// reads "5.0 on Google · 5 Reviews" with stars; until then it shows the Google
// logo and "Customer reviews on Google" with no stars or numbers.
export function GoogleBadge() {
  const { rating, reviewCount } = GOOGLE_REVIEWS_CONFIG;
  return (
    <a
      href="#reviews"
      className="mb-4 inline-flex h-11 w-fit max-w-full items-center gap-2.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.12] py-0 pl-2 pr-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={
        HAS_VERIFIED_AGGREGATE
          ? `${rating?.toFixed(1)} on Google, ${reviewCount} reviews. Read our reviews`
          : "Read our customer reviews on Google"
      }
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white">
        <GoogleG className="size-[1.1rem]" />
      </span>
      {HAS_VERIFIED_AGGREGATE ? (
        <>
          <Stars className="[&_svg]:size-[0.95rem]" />
          <span>
            {rating?.toFixed(1)} on Google
            <span className="mx-1.5 text-white/60" aria-hidden="true">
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
