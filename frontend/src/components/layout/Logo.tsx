import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center gap-3 ${onDark ? "text-white" : "text-forest"}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-10 shrink-0"
      >
        <path d="M32 7C17 7 8 14 8 24c0 5 3 8 8 8C27 32 32 22 32 7Z" />
        <path d="M6 35c5-9 11-15 19-20" />
      </svg>
      <span className="flex flex-col gap-1.5">
        <span
          className={`font-serif text-2xl leading-none font-medium whitespace-nowrap ${onDark ? "text-white" : "text-ink"}`}
        >
          {site.name}
        </span>
        <span className="text-[0.625rem] leading-none tracking-[0.25em] uppercase">
          {site.location}
        </span>
      </span>
    </Link>
  );
}
