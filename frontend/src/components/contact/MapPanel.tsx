/** Holds the place of the map until the studio address is known. */
export function MapPanel() {
  return (
    <div className="flex h-[225px] shrink-0 flex-col items-center justify-center gap-3 rounded-card bg-stone text-forest">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-6"
      >
        <path d="M12 22c-4-4-8-7.6-8-12a8 8 0 0 1 16 0c0 4.4-4 8-8 12Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      <p className="label-small">Map to be added</p>
    </div>
  );
}
