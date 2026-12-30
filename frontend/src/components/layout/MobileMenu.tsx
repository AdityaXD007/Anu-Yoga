"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { mainLinks, moreLinks, type NavLink } from "@/data/navigation";
import { ariaCurrent, isActivePath } from "@/lib/navigation";
import { useMenu } from "@/lib/useMenu";

const rowClass =
  "flex min-h-12 w-full items-center justify-between text-[0.9375rem] font-semibold text-ink transition-colors duration-200 hover:text-forest aria-[current]:text-forest aria-[current]:underline aria-[current]:decoration-line-active aria-[current]:underline-offset-8";

/** Menu button and full-screen menu for phones and tablets. */
export function MobileMenu() {
  const { pathname, isOpen, close, toggle, container, button } = useMenu();
  const isMoreActive = moreLinks.some((link) => isActivePath(pathname, link.href));
  // null: the visitor has not touched the section, so it follows the page.
  const [moreChoice, setMoreChoice] = useState<boolean | null>(null);
  const isMoreOpen = moreChoice ?? isMoreActive;

  // Stop the page behind the open menu from scrolling, and close the menu
  // when the window becomes wide enough for the desktop menu.
  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(width >= 64rem)");
    const root = document.documentElement;
    root.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [isOpen, close]);

  const renderLinks = (links: NavLink[]) =>
    links.map((link) => (
      <li key={link.href} className="border-b border-line">
        <Link
          href={link.href}
          aria-current={ariaCurrent(pathname, link.href)}
          onClick={close}
          className={rowClass}
        >
          {link.label}
        </Link>
      </li>
    ));

  return (
    <div ref={container} className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={toggle}
        className="-mr-2 grid size-11 place-items-center text-forest"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-6"
        >
          <path d={isOpen ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain bg-white"
      >
        <div className="container-page flex min-h-full flex-col pt-2 pb-6">
          <ul>
            {renderLinks(mainLinks)}
            <li className="border-b border-line">
              <button
                type="button"
                aria-expanded={isMoreOpen}
                aria-controls="mobile-more"
                onClick={() => setMoreChoice(!isMoreOpen)}
                className={`${rowClass} ${isMoreActive ? "text-forest" : ""}`}
              >
                More
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`mr-1 size-3.5 transition-transform duration-200 ${isMoreOpen ? "rotate-180" : ""}`}
                >
                  <path d="m1.5 3.75 4.5 4.5 4.5-4.5" />
                </svg>
              </button>
              <ul
                id="mobile-more"
                hidden={!isMoreOpen}
                className="mb-3 border-t border-line pl-4 [&>li:last-child]:border-b-0"
              >
                {renderLinks(moreLinks)}
              </ul>
            </li>
          </ul>
          <div className="mt-auto pt-6">
            <ButtonLink href="/book" onClick={close} className="w-full">
              Book Now
            </ButtonLink>
          </div>
        </div>
      </nav>
    </div>
  );
}
