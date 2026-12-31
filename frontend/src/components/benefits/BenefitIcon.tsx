import type { BenefitIconName } from "@/data/benefits";

const shapes: Record<BenefitIconName, React.ReactNode> = {
  // A person with arms stretched out.
  balance: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M4 10h16M12 10v5M12 15l-4 6.5M12 15l4 6.5" />
    </>
  ),
  // A dumbbell.
  strength: <path d="M7 12h10M7 6.5v11M17 6.5v11M3 9.5v5M21 9.5v5" />,
  heart: (
    <path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11Z" />
  ),
  // Moving air.
  breath: (
    <path d="M3 9h10.5A2.75 2.75 0 1 0 11 5M3 13h15a2.75 2.75 0 1 1-2.5 4M3 17h7.5" />
  ),
  // Circles around one point.
  focus: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12h.01" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
};

/** Small line icon on a card of the Benefits page. Decoration only. */
export function BenefitIcon({ name }: { name: BenefitIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {shapes[name]}
    </svg>
  );
}
