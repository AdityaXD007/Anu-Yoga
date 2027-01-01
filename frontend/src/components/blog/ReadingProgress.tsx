"use client";

import { useEffect, useRef } from "react";

/**
 * Line that fills while the visitor scrolls through the article around it. It
 * shows how much of the article has passed the middle of the screen, and stays
 * below the header.
 * Place it directly inside the element that holds the article text.
 */
export function ReadingProgress() {
  const container = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = container.current?.parentElement;
    if (!article) return;

    function update() {
      if (!article || !line.current) return;
      const { top, height } = article.getBoundingClientRect();
      const read = (window.innerHeight / 2 - top) / height;
      line.current.style.scale = `${Math.min(Math.max(read, 0), 1)} 1`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    // Screen readers have their own way to tell the position in the page.
    <div
      ref={container}
      aria-hidden="true"
      className="sticky top-22 z-10 flex items-center gap-2.5 bg-cream py-4"
    >
      <p className="label-small shrink-0 text-forest">Reading progress</p>
      <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-stone">
        <div
          ref={line}
          className="h-full origin-left rounded-full bg-line-active"
          style={{ scale: "0 1" }}
        />
      </div>
    </div>
  );
}
