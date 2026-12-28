"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { mainLinks, moreLinks } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

const itemClass =
  "flex items-center gap-1.5 border-b py-1.5 text-sm whitespace-nowrap transition-colors hover:text-forest";
const activeClass = "border-forest text-forest";
const inactiveClass = "border-transparent text-ink";

export function DesktopNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const moreButton = useRef<HTMLButtonElement>(null);
  const isMoreActive = moreLinks.some((link) => isActivePath(pathname, link.href));

  return (
    <nav aria-label="Main" className="max-lg:hidden">
      <ul className="flex items-center gap-5 xl:gap-8">
        {mainLinks.map((link) => {
          const isActive = isActivePath(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`${itemClass} ${isActive ? activeClass : inactiveClass}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}

        <li
          className="relative"
          // Close when keyboard focus or a click moves outside the menu.
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && isOpen) {
              setIsOpen(false);
              moreButton.current?.focus();
            }
          }}
        >
          <button
            ref={moreButton}
            type="button"
            aria-expanded={isOpen}
            aria-controls="more-menu"
            onClick={() => setIsOpen(!isOpen)}
            className={`${itemClass} ${isMoreActive ? activeClass : inactiveClass}`}
          >
            More
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className={`size-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
            >
              <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
            </svg>
          </button>
          <ul
            id="more-menu"
            hidden={!isOpen}
            className="absolute top-full right-0 mt-3 min-w-48 rounded-card border border-line bg-white py-2"
          >
            {moreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className="block px-5 py-2.5 text-sm text-ink hover:bg-mist hover:text-forest aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
}
