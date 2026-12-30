import Link from "next/link";
import { site } from "@/data/site";

const versions = {
  header: {
    name: "text-2xl md:text-[1.6875rem] text-forest group-hover:text-forest-light",
    location: "text-[0.5625rem] text-body",
  },
  footer: {
    name: "text-2xl md:text-[1.5625rem] text-white group-hover:text-seafoam",
    location: "text-[0.5rem] text-seafoam",
  },
};

/**
 * Text logo that links to the homepage.
 * Each line height equals the height of that font's capital letters, so the
 * 7px gap is measured between the letters themselves, and the header centres
 * the letters. The link's padding makes it easier to tap, and the negative
 * margin stops that padding from moving anything.
 */
export function Logo({ version }: { version: "header" | "footer" }) {
  const styles = versions[version];

  return (
    <Link
      href="/"
      aria-label={`${site.name} ${site.location}, home`}
      className="group -my-2 flex w-fit shrink-0 flex-col items-start gap-[7px] py-2 whitespace-nowrap"
    >
      <span
        className={`font-serif leading-[0.63] font-medium tracking-normal transition-colors duration-200 ${styles.name}`}
      >
        {site.name}
      </span>
      <span
        className={`font-sans leading-[0.727] font-semibold tracking-[1.55px] uppercase ${styles.location}`}
      >
        {site.location}
      </span>
    </Link>
  );
}
