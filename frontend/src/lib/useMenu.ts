"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Open and close logic shared by the "More" menu and the phone menu.
 * The menu closes with Escape, when a click or keyboard focus lands outside
 * it, and when the visitor moves to another page.
 */
export function useMenu() {
  const pathname = usePathname();
  // Remembering the page the menu was opened on means that it counts as
  // closed as soon as the page changes, also with the browser's back button.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenedOn(null), []);
  const toggle = () => setOpenedOn(isOpen ? null : pathname);

  useEffect(() => {
    if (!isOpen) return;

    function closeIfOutside(event: Event) {
      if (!container.current?.contains(event.target as Node)) setOpenedOn(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenedOn(null);
      button.current?.focus();
    }

    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return { pathname, isOpen, close, toggle, container, button };
}
