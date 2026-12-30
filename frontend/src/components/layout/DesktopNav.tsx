"use client";

import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { mainLinks, moreLinks } from "@/data/navigation";
import { ariaCurrent, isActivePath } from "@/lib/navigation";
import { useMenu } from "@/lib/useMenu";

// The "after" part is the thin line. It grows from left to right.
const itemClass =
  "relative flex h-10 items-center gap-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:text-forest after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-line-active after:transition-transform after:duration-300 hover:after:scale-x-100";
const activeClass = "text-forest after:scale-x-100";
const inactiveClass = "text-ink after:scale-x-0";

export function DesktopNav() {
  const { pathname, isOpen, close, toggle, container, button } = useMenu();
  const isMoreActive = moreLinks.some((link) => isActivePath(pathname, link.href));

  return (
    <nav aria-label="Main" className="ml-auto max-lg:hidden">
      <ul className="flex items-center gap-7">
        {mainLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={ariaCurrent(pathname, link.href)}
              className={`${itemClass} ${isActivePath(pathname, link.href) ? activeClass : inactiveClass}`}
            >
              {link.label}
            </Link>
          </li>
        ))}

        <li>
          <div ref={container} className="relative">
            <button
              ref={button}
              type="button"
              aria-expanded={isOpen}
              aria-controls="more-menu"
              onClick={toggle}
              className={`${itemClass} ${isMoreActive ? activeClass : inactiveClass}`}
            >
              More
              <svg
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`size-2.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              >
                <path d="m1.5 3.75 4.5 4.5 4.5-4.5" />
              </svg>
            </button>

            <div
              id="more-menu"
              hidden={!isOpen}
              // The height limit keeps the panel on short screens; it then scrolls.
              className="absolute top-full right-0 mt-8 max-h-[calc(100dvh-7rem)] w-[335px] overflow-y-auto rounded-card border border-line bg-white p-[23px] shadow-[0_12px_32px_rgb(36_72_59/0.12)]"
            >
              <div className="flex items-center justify-between">
                <p className="label-small text-forest">The Studio</p>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => {
                    close();
                    button.current?.focus();
                  }}
                  className="grid size-[33px] place-items-center rounded-card border border-line text-forest transition-colors duration-200 hover:bg-mist"
                >
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="size-3"
                  >
                    <path d="m1.5 1.5 9 9M10.5 1.5l-9 9" />
                  </svg>
                </button>
              </div>
              <p className="mt-2.5 font-serif text-[2.625rem] leading-[42px] font-medium text-ink">
                Explore more
              </p>
              <ul>
                {moreLinks.map((link) => (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      aria-current={ariaCurrent(pathname, link.href)}
                      onClick={close}
                      // The "before" part is the light green background.
                      className="group relative isolate flex h-[47px] items-center justify-between pt-3 text-[0.8125rem] font-semibold text-ink before:absolute before:-inset-x-2 before:top-3 before:bottom-0 before:-z-10 before:transition-colors before:duration-200 hover:before:bg-mist aria-[current]:text-forest"
                    >
                      {link.label}
                      <Arrow className="text-forest" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      </ul>
    </nav>
  );
}
