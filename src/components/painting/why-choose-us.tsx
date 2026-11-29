import { useEffect, useRef, useState } from "react";
import { BadgeCheck, ClipboardCheck, Heart, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: Heart,
    title: "Family-Oriented Service",
    description:
      "A customer-focused approach built on professionalism and care, from the first call to the final coat.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Insured",
    description: "Peace of mind when you hire a painting contractor for your home.",
  },
  {
    icon: ClipboardCheck,
    title: "Free Estimates",
    description:
      "Talk through your project with us and get an estimate before you commit to anything.",
  },
  {
    icon: BadgeCheck,
    title: "Free One-Year Touch-Ups",
    description:
      "We offer free touch-ups for one year. Ask us about the details when you request your estimate.",
  },
];

const CARD_CLASS =
  "group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]";

const AUTOPLAY_MS = 2500;

// One list, rendered once: a swipeable scroll-snap row on phones and a grid from
// the `sm` breakpoint up, so the headings and copy appear a single time in the
// HTML. On phones the row advances by itself every 2.5s (paused while the visitor
// touches it, and skipped for visitors who prefer reduced motion).
export function WhyChooseUs() {
  const listRef = useRef<HTMLUListElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onScroll = () => {
      const first = list.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + 16;
      setSelected(Math.min(REASONS.length - 1, Math.round(list.scrollLeft / step)));
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => list.removeEventListener("scroll", onScroll);
  }, []);

  // The row only scrolls on phones, so only then does it need to be keyboard-focusable.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list || paused) return;
    const phone = window.matchMedia("(max-width: 639px)");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!phone.matches) return;
      const first = list.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + 16;
      const current = Math.round(list.scrollLeft / step);
      const next = (current + 1) % REASONS.length;
      list.scrollTo({ left: next * step, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Painting Is About More Than Just Color"
          description="It's about the people you hire, the care they take, and the confidence you feel along the way."
        />

        <div className="-mx-6 mt-14 px-6 sm:mx-0 sm:px-0">
          <ul
            ref={listRef}
            tabIndex={isPhone ? 0 : undefined}
            aria-label={isPhone ? "Reasons to choose Bradley Interior Painting" : undefined}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onPointerDown={() => setPaused(true)}
            onPointerUp={() => setPaused(false)}
            onPointerCancel={() => setPaused(false)}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto py-2 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:py-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          >
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <li key={reason.title} className="w-[85%] shrink-0 snap-center sm:w-auto">
                  <div className={CARD_CLASS}>
                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-primary">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex justify-center gap-2 sm:hidden" aria-hidden="true">
            {REASONS.map((reason, i) => (
              <span
                key={reason.title}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === selected ? "w-6 bg-accent" : "w-2 bg-primary/20",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
