// ───────────────────────────────────────────────────────────────────────────
// Service content for Bradley Interior Painting.
//
// Every service page is generated from this single source of truth so all
// service pages share one cohesive voice, layout, and visual system. Copy is
// universal painting-industry language — no business-specific claims, no
// fabricated reviews, ratings, certifications, or service areas.
//
// To hide a service a contractor doesn't offer, remove its key from
// site.config.json → services.enabled. Its page then returns 404 and it
// disappears from the nav, footer, homepage, and form dropdown.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { IMAGES } from "./site-images";
import { WORK_IMAGES, type WorkImage } from "./work-media";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; label: string };
export type ServiceDetail = { title: string; description: string };
export type RelatedService = { key?: ServiceKey; href?: string; text: string };

// Gallery entry from a real owner-supplied photo (4:3 crop where available).
const real = (img: WorkImage): GalleryItem => ({
  src: img.card ?? img.src,
  alt: img.alt,
  label: img.label,
});

export interface ServiceConfig {
  slug: string;
  path: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  // Hero paragraph on the service page (the card text above stays short).
  intro: string;
  // Section headings that would otherwise be identical on every service page.
  processTitle: string;
  processDescription: string;
  galleryTitle?: string;
  ctaTitle: string;
  ctaBody: string;
  // Used for the page <meta description>; falls back to shortDescription.
  metaDescription?: string;
  // <title> for the page (falls back to "<title> in <city> | <business>").
  seoTitle?: string;
  // H1 text; defaults to `title`.
  headline?: string;
  // "What's included" cards and contextual links to related services.
  details: { title: string; description: string; items: ServiceDetail[] };
  related: RelatedService[];
  explanation: { title: string; body: string };
  benefits: ServiceBenefit[];
  process: ServiceStep[];
  gallery: GalleryItem[];
  faqs: ServiceFaq[];
  heroImage: string;
  heroAlt: string;
  // Gallery heading text and the small caption under it. Empty note = no caption
  // (used when every gallery image is a real project photo).
  galleryDescription?: string;
  galleryNote?: string;
}

const BASE_SERVICES = {
  interior: {
    slug: "interior-painting",
    path: "/services/interior-painting",
    title: "Interior Painting",
    eyebrow: "Interior Painting Services",
    shortDescription:
      "Refresh your living spaces with beautiful color, smooth finishes, and thoughtful attention to the details that matter.",
    metaDescription:
      "Interior painting for walls, ceilings, doors and trim in Kalamazoo, MI. Fully insured, with free estimates and free one-year touch-ups. Call (269) 547-3775.",
    explanation: {
      title: "Painting That Starts With Preparation",
      body: "A good interior paint job is mostly decided before the first coat. Damage gets repaired, surfaces get prepared, and ceilings, trim and doors are planned along with the walls so the finished room looks consistent.\n\nCommon residential interior painting projects include refreshing one room, repainting several rooms, updating ceilings and trim, and painting after repairs. If a wall needs work first, we also offer [drywall patching](/services/drywall-patching) and [drywall finishing](/services/drywall-finishing), so the repair and the painting can be handled by one company.",
    },
    benefits: [
      {
        title: "Fresh, Cohesive Rooms",
        description:
          "Walls, ceilings, trim and doors can be planned together so the finished room feels consistent.",
      },
      {
        title: "Repairs and Paint, One Company",
        description:
          "Holes, dents and cracks can be patched and finished before painting, so you aren't coordinating separate contractors.",
      },
      {
        title: "A Free Estimate First",
        description:
          "Tell us about your rooms and get a free estimate before you decide. We're fully insured and offer free one-year touch-ups.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Rooms",
        description:
          "Share which rooms, ceilings or trim you'd like painted and the look you have in mind.",
      },
      {
        number: "02",
        title: "Review the Details",
        description:
          "We'll talk through preparation, colors and timing, and give you a free estimate.",
      },
      {
        number: "03",
        title: "Paint with Care",
        description:
          "Surfaces are prepared and painted with attention to clean lines. Ask us about our free one-year touch-ups.",
      },
    ],
    gallery: [
      real(WORK_IMAGES.doorTrim),
      real(WORK_IMAGES.platformTrim),
      real(WORK_IMAGES.hallwayCeiling),
      real(WORK_IMAGES.brightRoomCeiling),
    ],
    faqs: [
      {
        q: "What should I do before an interior painting project?",
        a: "Where possible, clearing the area and letting us know about any concerns helps the work go smoothly. We'll talk through what's needed at your estimate.",
      },
      {
        q: "Can damaged drywall be repaired before painting?",
        a: "Yes. Drywall patching and finishing are services we offer, so repairs and painting can be handled together as one project.",
      },
      {
        q: "Do you paint walls, ceilings and trim?",
        a: "Yes. We paint walls, ceilings, trim and doors in your home.",
      },
      {
        q: "What affects the cost of interior painting?",
        a: "Typically the size of the space, the number of rooms, the condition of the surfaces and whether repairs are needed first. Request a free estimate for a quote based on your project.",
      },
      {
        q: "How long does an interior project take?",
        a: "Timelines depend on the size and scope of the project. We'll walk through expected timing with you before any work begins.",
      },
      {
        q: "What happens when I request an estimate?",
        a: "Send a request with the form on this page or call (269) 547-3775. We'll talk through your project and provide a free estimate.",
      },
    ],
    seoTitle: "Interior Painters in Kalamazoo, MI | Bradley Interior Painting",
    headline: "Interior Painting Services in Kalamazoo, MI",
    details: {
      title: "What Interior Painting Includes",
      description: "From a single bedroom to several rooms, here is what the work covers.",
      items: [
        {
          title: "Walls & Ceilings",
          description:
            "Interior wall painting with fresh, even coverage on walls and ceilings, in one room or throughout your home.",
        },
        {
          title: "Trim & Doors",
          description:
            "Careful brushwork on baseboards, door frames and doors for crisp lines where surfaces meet.",
        },
        {
          title: "Preparation",
          description:
            "Surfaces are prepared before paint goes on. We'll talk through protecting floors and furniture at your estimate.",
        },
        {
          title: "Repairs Before Paint",
          description:
            "Minor wall damage can be patched and finished first, so the wall is smooth and ready for color.",
        },
      ],
    },
    related: [
      {
        key: "drywallPatching",
        text: "Wall damage before painting? See our drywall repair and patching.",
      },
      { key: "drywallFinishing", text: "Need a smooth surface first? See our drywall finishing." },
      { key: "exterior", text: "Painting outside too? See our exterior house painting." },
    ],
    galleryDescription:
      "A look at interior painting by our crew: ceilings, trim, and carefully prepared rooms.",
    galleryNote: "",
    intro:
      "Give your home a fresh look with professional interior painting from Bradley Interior Painting. Whether you're updating a single room or repainting multiple areas of your home, we provide painting services for walls, ceilings, doors and trim in Kalamazoo, Michigan.",
    processTitle: "From First Call to Final Coat",
    processDescription: "Here's what to expect when you ask us about interior painting.",
    galleryTitle: "Interior Painting in Action",
    ctaTitle: "Ready to Repaint Your Kalamazoo Home?",
    ctaBody:
      "Tell us about your rooms and request a free estimate. Repairs before painting can be part of the same project.",
    heroImage: WORK_IMAGES.brightRoomCeiling.card ?? WORK_IMAGES.brightRoomCeiling.src,
    heroAlt: WORK_IMAGES.brightRoomCeiling.alt,
  },

  exterior: {
    slug: "exterior-painting",
    path: "/services/exterior-painting",
    title: "Exterior Painting",
    eyebrow: "Exterior Painting Services",
    shortDescription:
      "Give your property a fresh look with exterior painting designed to enhance curb appeal and protect its appearance.",
    metaDescription:
      "Exterior house painting in Kalamazoo, MI: siding, trim and porch areas, with careful preparation. Fully insured. Request a free estimate today.",
    explanation: {
      title: "Curb Appeal That Lasts",
      body: "Residential exterior painting protects your property and gives it a fresh, well-cared-for appearance. Michigan's seasons put real wear on exterior paint, from sun and rain to snow and temperature swings, and fading, peeling or cracked paint is a sign a surface needs attention.\n\nCleaning, patching and priming before painting help the new paint look its best. Typical projects include repainting siding, refreshing window and door trim, and painting porch areas. Tell us what you'd like painted and we'll talk through the surfaces at your estimate. Looking for work inside too? See our [interior painting](/services/interior-painting).",
    },
    benefits: [
      {
        title: "Renewed Curb Appeal",
        description:
          "A fresh exterior color and clean finish give your property a welcoming, well-cared-for look.",
      },
      {
        title: "Surface Preparation",
        description: "Cleaning, patching, and priming help the new paint adhere and look its best.",
      },
      {
        title: "Protection from the Elements",
        description:
          "Quality exterior paint helps shield siding and trim from sun, moisture, and everyday wear.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Home",
        description:
          "Share what you'd like painted, such as siding, trim or a porch, and the look you want.",
      },
      {
        number: "02",
        title: "Review the Surfaces",
        description:
          "We'll look at the condition of the surfaces and talk through preparation, timing and a free estimate.",
      },
      {
        number: "03",
        title: "Prepare and Paint",
        description:
          "Surfaces are prepared, then painted for a clean, even finish. Ask us about our free one-year touch-ups.",
      },
    ],
    gallery: [
      real(WORK_IMAGES.porchCeiling),
      real(WORK_IMAGES.windowLadder),
      real(WORK_IMAGES.stuccoPrep),
      real(WORK_IMAGES.blueHouse),
    ],
    faqs: [
      {
        q: "When is a good time to paint a house in Michigan?",
        a: "Exterior painting generally goes best in dry, moderate weather, so timing depends on conditions. We'll talk through timing with you when you request your estimate.",
      },
      {
        q: "What affects exterior painting costs?",
        a: "Typically the size of the home, the condition of the surfaces, how much preparation is needed and which areas you want painted. Request a free estimate for a quote based on your project.",
      },
      {
        q: "Can damaged or peeling paint be addressed?",
        a: "Often, yes. Peeling or damaged paint typically needs to be addressed before repainting. We'll look at your home's surfaces at your estimate and explain what's needed.",
      },
      {
        q: "What exterior surfaces do you paint?",
        a: "We paint house siding, exterior trim and porch areas. Tell us what you'd like painted and we'll confirm what's possible.",
      },
      {
        q: "What affects how long exterior paint lasts?",
        a: "Preparation, the paint used, and exposure to sun, moisture and temperature swings all play a part. We'll talk through your home's surfaces and what to expect at your estimate.",
      },
      {
        q: "Do you offer touch-ups after an exterior painting project?",
        a: "We offer free touch-ups for one year. Ask us about the details when you request your estimate.",
      },
      {
        q: "Do you paint houses in Kalamazoo?",
        a: "Yes. We're based in Kalamazoo, Michigan, and exterior house painting is one of our core services.",
      },
      {
        q: "What happens when I request an estimate?",
        a: "Send a request with the form on this page or call (269) 547-3775. We'll talk through your project and provide a free estimate.",
      },
    ],
    seoTitle: "Exterior House Painting in Kalamazoo, MI | Bradley Interior Painting",
    headline: "Exterior House Painting in Kalamazoo, MI",
    details: {
      title: "What Exterior Painting Includes",
      description: "Siding, trim, and the preparation that helps a finish hold up.",
      items: [
        {
          title: "Siding & Trim",
          description:
            "Painting for house siding, window and door trim, and porch areas, from first coat to finished edges.",
        },
        {
          title: "Cleaning, Patching & Priming",
          description:
            "Cleaning, patching and priming help the new paint adhere and look its best.",
        },
        {
          title: "Curb Appeal",
          description: "A fresh, even color refreshes how your home looks from the street.",
        },
        {
          title: "Michigan Weather",
          description:
            "Freeze-thaw winters and humid summers are hard on exterior paint, which is why preparation and timing matter. We'll talk through timing with you at your estimate.",
        },
      ],
    },
    related: [
      { key: "interior", text: "Refreshing the inside too? See our interior painting." },
      { href: "/#services", text: "See all of our painting and drywall services." },
    ],
    galleryDescription:
      "A look at exterior painting by our crew: siding, porches, window trim, and surface preparation.",
    galleryNote: "",
    intro:
      "Faded, peeling or tired-looking paint can make a home feel neglected. Bradley Interior Painting provides exterior house painting in Kalamazoo, Michigan, covering siding, trim and porch areas, with careful preparation before the paint goes on.",
    processTitle: "From First Call to Fresh Exterior",
    processDescription: "Here's what to expect when you ask us about exterior painting.",
    galleryTitle: "Exterior Painting in Action",
    ctaTitle: "Give Your Home's Exterior a Fresh Look",
    ctaBody:
      "Request a free estimate for siding, trim or porch painting and we'll talk through your home's surfaces.",
    heroImage: WORK_IMAGES.blueHouse.card ?? WORK_IMAGES.blueHouse.src,
    heroAlt: WORK_IMAGES.blueHouse.alt,
  },

  drywallHanging: {
    slug: "drywall-hanging",
    path: "/services/drywall-hanging",
    title: "Drywall Hanging",
    eyebrow: "Drywall Hanging Services",
    shortDescription:
      "Drywall installation for residential interior projects, giving your walls and ceilings a solid, smooth starting point.",
    metaDescription:
      "Drywall hanging and sheetrock installation in Kalamazoo, MI for renovations, new rooms and replacement sections, with finishing and painting available.",
    explanation: {
      title: "A Solid Start for Every Wall",
      body: "Drywall hanging, also called drywall installation or sheetrock installation, creates the walls and ceilings every finished room is built on. It comes up in renovations, in new interior spaces, and when damaged sections need to be replaced.\n\nCareful measuring, fitting and fastening matter because gaps and uneven panels show through later. Hanging is the installation stage: [drywall finishing](/services/drywall-finishing) comes next to smooth the seams, and then [interior painting](/services/interior-painting) completes the room.",
    },
    benefits: [
      {
        title: "Residential Interior Projects",
        description:
          "Drywall installation for the walls and ceilings of your home, from a single room to a larger project.",
      },
      {
        title: "Clean, Careful Installation",
        description:
          "Careful measuring and fitting help the panels go up flat, tight, and ready for finishing.",
      },
      {
        title: "One Team, Start to Finish",
        description:
          "Hanging, finishing, and painting are all services we offer, so your project stays coordinated.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Project",
        description:
          "Share the room or area, whether it's new walls, an addition or a replacement section.",
      },
      {
        number: "02",
        title: "Review the Space",
        description: "We'll talk through the scope and timing and give you a free estimate.",
      },
      {
        number: "03",
        title: "Hang and Prepare",
        description:
          "Drywall is installed and left ready for finishing. We can handle finishing and painting too.",
      },
    ],
    gallery: [
      {
        src: IMAGES.galleryLivingRoom,
        alt: "Illustrative image of a finished living room with smooth interior walls",
        label: "Smooth Walls",
      },
      real(WORK_IMAGES.hangingPanels),
      real(WORK_IMAGES.hangingWall),
      {
        src: IMAGES.trust,
        alt: "Illustrative image of a painter carefully working by hand",
        label: "Careful Work",
      },
    ],
    faqs: [
      {
        q: "Is drywall hanging the same as sheetrock installation?",
        a: 'Yes. Hanging and installation both mean putting drywall panels up, and "Sheetrock" is a brand name many people use to mean drywall in general. We provide drywall hanging for residential interior projects.',
      },
      {
        q: "What is the difference between drywall hanging and finishing?",
        a: "Hanging is installing the drywall panels. Finishing comes afterward and smooths the seams and fasteners so the walls are ready for primer and paint.",
      },
      {
        q: "Can drywall installation and painting be coordinated?",
        a: "Yes. Drywall hanging, drywall finishing and interior painting are all services we offer, so one company can carry a project from installation to the final coat.",
      },
      {
        q: "What types of projects need drywall installation?",
        a: "Renovations, new interior spaces and replacing damaged sections are common examples. Tell us about your project and we'll let you know how we can help.",
      },
      {
        q: "What affects drywall installation costs?",
        a: "Typically the size of the area, the number of walls or ceilings involved and the scope of the project. Request a free estimate for a quote based on your project.",
      },
      {
        q: "What happens after the drywall is hung?",
        a: "Seams and fasteners are finished before painting. We offer drywall finishing and interior painting, so the same company can carry the project through.",
      },
      {
        q: "What happens when I request an estimate?",
        a: "Send a request with the form on this page or call (269) 547-3775. We'll talk through your project and provide a free estimate.",
      },
    ],
    seoTitle: "Drywall Installation in Kalamazoo, MI | Bradley Interior Painting",
    headline: "Drywall Installation & Hanging in Kalamazoo, MI",
    details: {
      title: "What Drywall Hanging Includes",
      description: "Installation for the walls and ceilings of residential interior projects.",
      items: [
        {
          title: "Wall & Ceiling Panels",
          description: "Drywall panels measured, cut and fastened to walls and ceilings.",
        },
        {
          title: "Room Projects",
          description: "New spaces, additions and replacement sections in your home.",
        },
        {
          title: "Ready for Finishing",
          description:
            "Panels go up flat and tight so taping, finishing and painting can follow smoothly.",
        },
        {
          title: "One Team",
          description:
            "Hanging, finishing and painting are all services we offer, so your project stays coordinated.",
        },
      ],
    },
    related: [
      {
        key: "drywallFinishing",
        text: "After hanging comes finishing. See our drywall finishing.",
      },
      { key: "interior", text: "Ready for color? See our interior painting." },
    ],
    galleryDescription:
      "Illustrative examples of drywall installation and the smooth, finished walls that follow.",
    galleryNote: "Illustrative stock imagery, not Bradley Interior Painting projects",
    intro:
      "Planning a renovation, a new interior space or a section that needs replacing? Bradley Interior Painting provides drywall installation and hanging, sometimes called sheetrock installation, for residential interior projects in Kalamazoo, Michigan, with finishing and painting available from the same company.",
    processTitle: "From Bare Studs to Hung Drywall",
    processDescription: "Here's what to expect when you ask us about drywall installation.",
    galleryTitle: "Illustrative Drywall Examples",
    ctaTitle: "Planning a Drywall Installation Project?",
    ctaBody:
      "Tell us about the room and request a free estimate. Finishing and painting can follow from the same company.",
    heroImage: WORK_IMAGES.hangingWall.src,
    heroAlt: WORK_IMAGES.hangingWall.alt,
  },

  drywallPatching: {
    slug: "drywall-patching",
    path: "/services/drywall-patching",
    title: "Drywall Patching",
    eyebrow: "Drywall Patching Services",
    shortDescription:
      "Repairs for holes, cracks, and damaged drywall, so your walls and ceilings look smooth and whole again.",
    metaDescription:
      "Drywall repair in Kalamazoo, MI: patching holes, dents and cracks, plus wall repair and painting from one company. Free estimates.",
    explanation: {
      title: "Wall Repair and Painting, Handled Together",
      body: "Holes, dents and surface cracks are common in lived-in homes, and they can make an otherwise nice room look worn. Whether it's a small hole, a dent or a damaged section of drywall, patching restores the area, finishing smooths it, and paint blends it into the surrounding wall. Because we offer patching, [drywall finishing](/services/drywall-finishing) and [interior painting](/services/interior-painting), you can coordinate wall repair and painting through one company.\n\nIf the damage came from a leak or moisture, the source needs to be fixed first, or the damage can return. Structural concerns should be looked at by a qualified professional before cosmetic repairs.",
    },
    benefits: [
      {
        title: "Holes, Cracks, and Damage",
        description:
          "Repairs for the common drywall problems found in lived-in homes, large and small.",
      },
      {
        title: "A Smooth, Even Surface",
        description: "Careful repair work helps the patched area blend in with the wall around it.",
      },
      {
        title: "Ready for Paint",
        description:
          "Because we also finish and paint, repairs can move straight into a fresh coat of color.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About the Damage",
        description:
          "Describe the holes, dents or cracks, where they are, and what caused them if you know.",
      },
      {
        number: "02",
        title: "Review the Repair",
        description: "We'll talk through what the repair involves and give you a free estimate.",
      },
      {
        number: "03",
        title: "Repair and Finish",
        description:
          "The area is patched and smoothed so it's ready for paint. We can paint it too.",
      },
    ],
    gallery: [
      {
        src: IMAGES.galleryLivingRoom,
        alt: "Illustrative image of a living room with smooth, even interior walls",
        label: "Smooth Walls",
      },
      real(WORK_IMAGES.crackedCeiling),
      real(WORK_IMAGES.patchingHand),
      {
        src: IMAGES.galleryTrim,
        alt: "Illustrative image of crisp trim meeting a clean wall",
        label: "Clean Details",
      },
    ],
    faqs: [
      {
        q: "What types of drywall damage can be repaired?",
        a: "We repair holes, dents, nonstructural surface cracks and damaged areas of drywall. If you're not sure what you're looking at, describe it in the estimate form or give us a call.",
      },
      {
        q: "Can drywall repair and painting be completed together?",
        a: "Yes. Drywall patching, finishing and interior painting are all services we offer, so the repair and the painting can be handled together.",
      },
      {
        q: "What should I do if drywall damage is caused by a leak?",
        a: "Have the source of the leak or moisture fixed first. Repairing drywall before the cause is resolved risks the damage returning. Once the cause is resolved, we can talk through the repair.",
      },
      {
        q: "What affects the cost of drywall repair?",
        a: "Typically the size and number of damaged areas and the type of damage. Request a free estimate for a quote based on your project.",
      },
      {
        q: "How are walls prepared for painting after a repair?",
        a: "Once the area is patched and smoothed, it's ready for primer and paint. We can paint the wall too, so the repair blends in. We'll talk through your wall at your estimate.",
      },
      {
        q: "Will the repair show after painting?",
        a: "Our goal is a repair that blends into the wall. Drywall patching, finishing and painting all come from one team so the result looks consistent.",
      },
      {
        q: "What happens when I request an estimate?",
        a: "Send a request with the form on this page or call (269) 547-3775. We'll talk through your project and provide a free estimate.",
      },
    ],
    seoTitle: "Drywall Repair in Kalamazoo, MI | Bradley Interior Painting",
    headline: "Drywall Repair & Patching in Kalamazoo, MI",
    details: {
      title: "What Drywall Patching Covers",
      description: "Common repairs that make a room look worn, and what we do about them.",
      items: [
        {
          title: "Drywall Hole Repair",
          description: "Repairs for holes from doorknobs, hardware and everyday wear.",
        },
        {
          title: "Dents and Surface Cracks",
          description:
            "Repairs for dents and nonstructural cracks along seams and in walls and ceilings.",
        },
        {
          title: "Damaged Drywall Repair",
          description:
            "Repairs for damaged areas, including damage from earlier projects once the cause has been resolved.",
        },
        {
          title: "Wall Preparation Before Painting",
          description:
            "Repaired areas are finished smooth, so the wall is ready for primer and paint.",
        },
      ],
    },
    related: [
      { key: "drywallFinishing", text: "Want a seamless surface? See our drywall finishing." },
      { key: "interior", text: "Repairs done? See our interior painting." },
    ],
    galleryDescription: "Illustrative examples of drywall repair and smooth, paint-ready finishes.",
    galleryNote:
      "Illustrative stock imagery, except the cracked-ceiling photo supplied by Bradley Interior Painting",
    intro:
      "Damaged walls don't have to stay that way. Bradley Interior Painting provides drywall patching and repair services for homeowners in Kalamazoo, helping restore damaged areas and prepare walls for a fresh coat of paint.",
    processTitle: "From Damaged Wall to Paint-Ready Surface",
    processDescription: "Here's what to expect when you ask us about a drywall repair.",
    galleryTitle: "Illustrative Drywall Repair Examples",
    ctaTitle: "Need Drywall Repairs Before Painting?",
    ctaBody:
      "Tell us about the damage and request a free estimate. We can repair, finish and paint the area.",
    heroImage: WORK_IMAGES.patchingHand.src,
    heroAlt: WORK_IMAGES.patchingHand.alt,
  },

  drywallFinishing: {
    slug: "drywall-finishing",
    path: "/services/drywall-finishing",
    title: "Drywall Finishing",
    eyebrow: "Drywall Finishing Services",
    shortDescription:
      "Prepare drywall surfaces for a smooth, paint-ready finish that sets up the final coat of color.",
    metaDescription:
      "Drywall finishing in Kalamazoo, MI: taping, mudding and sanding seams and fasteners so walls are ready for primer and paint. Free estimates.",
    explanation: {
      title: "The Smooth Finish Under the Paint",
      body: "Finishing, often called drywall taping and mudding, is the step between installed drywall and a painted wall. Seams and fasteners are covered and smoothed so the surface looks flat and even once the color goes on, which is what separates a wall that looks good from one that looks right.\n\nThe three services fit together: [drywall hanging](/services/drywall-hanging) installs the panels, [drywall patching](/services/drywall-patching) repairs damage, and finishing smooths the surface for paint. When you're ready for color, we also offer [interior painting](/services/interior-painting).",
    },
    benefits: [
      {
        title: "Smooth, Paint-Ready Surfaces",
        description: "Seams and fasteners are smoothed so walls are prepared for primer and paint.",
      },
      {
        title: "Attention to Detail",
        description:
          "Patient, careful finishing helps the final coat of paint look even and complete.",
      },
      {
        title: "Finishing and Painting Together",
        description:
          "Since we paint too, the same team can carry your project from bare drywall to finished color.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Project",
        description:
          "Share the room or rooms and where the project stands, from newly hung drywall to repaired walls.",
      },
      {
        number: "02",
        title: "Review the Surfaces",
        description: "We'll talk through what finishing is needed and give you a free estimate.",
      },
      {
        number: "03",
        title: "Finish and Prepare",
        description:
          "Seams are finished and smoothed so the walls are ready for paint. We can paint them too.",
      },
    ],
    gallery: [
      {
        src: IMAGES.galleryLivingRoom,
        alt: "Illustrative image of a living room with smooth, finished walls",
        label: "Smooth Finish",
      },
      real(WORK_IMAGES.finishingRoom),
      real(WORK_IMAGES.finishingDetail),
      {
        src: IMAGES.trust,
        alt: "Illustrative image of a painter carefully finishing a surface by hand",
        label: "Careful Work",
      },
    ],
    faqs: [
      {
        q: "What does drywall finishing include?",
        a: "Finishing prepares drywall for paint by taping seams, applying joint compound and sanding the surface smooth. We'll talk through what your project needs at your free estimate.",
      },
      {
        q: "What is the difference between drywall finishing and installation?",
        a: "Installation (hanging) puts the drywall panels up. Finishing comes next and smooths the seams and fasteners so the surface is ready for primer and paint.",
      },
      {
        q: "How is drywall prepared for painting?",
        a: "Seams and fasteners are finished and the surface is sanded smooth, then it's ready for primer and paint. We'll talk through your specific project at your estimate.",
      },
      {
        q: "Can you paint after finishing the drywall?",
        a: "Yes. Interior painting is one of our core services, so the same company can take your project from finishing through the final coat.",
      },
      {
        q: "What affects the cost of drywall finishing?",
        a: "Typically the size of the area and the amount of finishing needed. Request a free estimate for a quote based on your project.",
      },
      {
        q: "What happens when I request an estimate?",
        a: "Send a request with the form on this page or call (269) 547-3775. We'll talk through your project and provide a free estimate.",
      },
    ],
    seoTitle: "Drywall Finishing in Kalamazoo, MI | Bradley Interior Painting",
    headline: "Drywall Finishing in Kalamazoo, MI",
    details: {
      title: "What Drywall Finishing Involves",
      description: "The steps between hung drywall and a wall that is ready for paint.",
      items: [
        {
          title: "Taping & Joint Compound",
          description: "Seams and fasteners are covered with tape and joint compound.",
        },
        {
          title: "Sanding & Smoothing",
          description: "The surface is sanded and smoothed so it looks flat and even.",
        },
        {
          title: "Paint-Ready Surfaces",
          description: "A finished surface is ready for primer and paint.",
        },
        {
          title: "From Hanging to Painting",
          description:
            "Hanging, finishing and painting are all services we offer, so one team can carry the project through.",
        },
      ],
    },
    related: [
      { key: "drywallHanging", text: "Starting with bare walls? See our drywall hanging." },
      { key: "interior", text: "Ready for color? See our interior painting." },
    ],
    galleryDescription:
      "Illustrative examples of finished drywall surfaces that are ready for paint.",
    galleryNote: "Illustrative stock imagery, not Bradley Interior Painting projects",
    intro:
      "Smooth, paint-ready walls start with careful drywall finishing. Bradley Interior Painting finishes drywall seams and fasteners and prepares surfaces for primer and paint in Kalamazoo, Michigan, whether the drywall was just hung or has been repaired.",
    processTitle: "From Hung Drywall to Paint-Ready Walls",
    processDescription: "Here's what to expect when you ask us about drywall finishing.",
    galleryTitle: "Illustrative Drywall Finishing Examples",
    ctaTitle: "Get Your Walls Ready for Paint",
    ctaBody:
      "Tell us where your project stands and request a free estimate. Finishing and painting can come from the same company.",
    heroImage: WORK_IMAGES.finishingDetail.src,
    heroAlt: WORK_IMAGES.finishingDetail.alt,
  },
} satisfies Record<string, ServiceConfig>;

// Apply per-client title/description overrides from site.config.json.
export const SERVICES = Object.fromEntries(
  Object.entries(BASE_SERVICES).map(([key, base]) => {
    const o = siteConfig.services.overrides[key as ServiceKey] ?? {};
    return [
      key,
      {
        ...base,
        ...(o.title ? { title: o.title } : {}),
        ...(o.shortDescription ? { shortDescription: o.shortDescription } : {}),
        ...(o.metaDescription ? { metaDescription: o.metaDescription } : {}),
      },
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export function isServiceEnabled(key: ServiceKey) {
  return siteConfig.services.enabled.includes(key);
}

// Ordered list for the header dropdown, footer links, and the home services grid.
// Only services enabled in site.config.json appear.
export const SERVICE_LIST: ServiceConfig[] = siteConfig.services.enabled.map((k) => SERVICES[k]);
