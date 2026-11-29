import { BadgeCheck, ClipboardCheck, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

// The three verified differentiators, shown as compact chips in heroes.
// Wording is kept deliberately plain: free one-year touch-ups are stated
// without adding terms the business hasn't confirmed.
const BADGES = [
  { icon: ShieldCheck, label: "Fully insured" },
  { icon: ClipboardCheck, label: "Free estimates" },
  { icon: BadgeCheck, label: "Free one-year touch-ups" },
];

export function TrustBadges({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/90",
        className,
      )}
    >
      {BADGES.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2">
          <Icon className="size-4 text-accent" />
          {label}
        </li>
      ))}
    </ul>
  );
}
