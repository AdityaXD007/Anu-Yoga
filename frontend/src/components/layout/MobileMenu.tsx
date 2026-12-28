"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { mainLinks, moreLinks } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

/** Menu button and panel for phones and tablets. */
export function MobileMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  return (
    <div
      className="lg:hidden"
      onBlur={(event) => {
        // Close when keyboard focus moves on to the page behind the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          close();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          close();
          menuButton.current?.focus();
        }
      }}
    >
      <button
        ref={menuButton}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen(!isOpen)}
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
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-b border-line bg-white"
      >
        <div className="container-page py-4">
          <ul>
            {[...mainLinks, ...moreLinks].map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                  onClick={close}
                  className="block py-3 text-ink underline-offset-8 aria-[current=page]:text-forest aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/book" onClick={close} className="mt-5 mb-2 w-full">
            Book Now
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
}
