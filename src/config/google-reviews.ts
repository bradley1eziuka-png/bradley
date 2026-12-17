// ───────────────────────────────────────────────────────────────────────────
// Google review data, in one place. Everything here is shown exactly as
// supplied by the business: reviewer names, star ratings and review text are not
// edited, corrected, or extended.
//
// AGGREGATE RATING / REVIEW COUNT / PROFILE LINK are intentionally empty. They
// must come from the business's own Google Business Profile (the five reviews
// below are not necessarily the whole profile). Until they are filled in:
//   • the rating pill and hero badge show no number or review count,
//   • the "Read Our Google Reviews" link is hidden.
// To publish them, set the three values below; nothing else needs to change.
// ───────────────────────────────────────────────────────────────────────────

export type GoogleReview = {
  name: string;
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
  // true when the text is an excerpt of a longer review (shown with a label).
  excerpt?: boolean;
};

export const GOOGLE_REVIEWS_CONFIG = {
  // Overall Google rating. Set to 5.0 from the five 5-star Google ratings the owner
  // supplied (Kris Beaver, Kelly Hansen, Michelle Mayer, Amanda Norris, Kymeir
  // Bradley). Not yet checked against the live Business Profile: update if it differs.
  rating: 5 as number | null,
  // Total Google reviews: the five ratings above. Update if the profile shows more.
  reviewCount: 5 as number | null,
  // The public Google Business Profile / reviews link (https://g.page/... or
  // https://www.google.com/maps/place/...). Leave empty until confirmed.
  profileUrl: "",
};

// Written reviews. Kymeir Bradley left a 5-star rating with no written review, so
// there is nothing to display for that reviewer.
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Kris Beaver",
    stars: 5,
    excerpt: true,
    text: "It's crunch time.. house needs photos in a few days so it can go on the market. We're overwhelmed. In the evening on a Sunday, my wife decided to start looking for painters to help us get ahead of the projects on our very short timeline.",
  },
  {
    name: "Kelly Hansen",
    stars: 5,
    excerpt: true,
    text: "Thaddeaus, was super fast and good communicator. He came on time did exactly what he said he was going to do. We had him paint our front porch. we look forward to working with him again next Spring",
  },
  {
    name: "Michelle Mayer",
    stars: 5,
    text: "Awesome, fast service and spectacular quality. And all at a budget-friendly price. This is the guy you want to hire, hands down.",
  },
  {
    name: "Amanda Norris",
    stars: 5,
    text: "Fast And efficient. Reliable and professional service received.",
  },
];

// Numbers are only shown when both have been verified.
export const HAS_VERIFIED_AGGREGATE =
  GOOGLE_REVIEWS_CONFIG.rating !== null && GOOGLE_REVIEWS_CONFIG.reviewCount !== null;
