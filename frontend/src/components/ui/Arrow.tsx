/**
 * Small line arrow. It moves 4px to the right when the mouse is over the
 * nearest parent with the "group" class, unless the visitor asked for less motion.
 * With "back" it points and moves to the left.
 */
export function Arrow({
  className = "",
  back = false,
}: {
  className?: string;
  back?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`size-3 shrink-0 transition-transform duration-200 ${back ? "rotate-180 motion-safe:group-hover:-translate-x-1" : "motion-safe:group-hover:translate-x-1"} ${className}`}
    >
      <path d="M.75 6h10.5M7 1.75 11.25 6 7 10.25" />
    </svg>
  );
}
