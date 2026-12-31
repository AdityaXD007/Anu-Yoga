"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import type { GalleryPhoto } from "@/data/gallery";

type PhotoViewerProps = {
  ref: React.RefObject<HTMLDialogElement | null>;
  photos: GalleryPhoto[];
  current: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

const buttonClass =
  "h-11 rounded-card border border-forest px-4 text-xs font-semibold transition-colors duration-200";

/**
 * Large photo on top of the page. The browser's own <dialog> closes it with
 * Escape and makes the page behind it unreachable.
 */
export function PhotoViewer({
  ref,
  photos,
  current,
  onChange,
  onClose,
}: PhotoViewerProps) {
  const titleId = useId();
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[current];

  // After the last photo comes the first one again.
  const showPrevious = () => onChange((current - 1 + photos.length) % photos.length);
  const showNext = () => onChange((current + 1) % photos.length);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
    if (event.key !== "Tab") return;

    // Tab goes round inside the viewer.
    const buttons = event.currentTarget.querySelectorAll("button");
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === event.currentTarget)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleTouchStart(event: React.TouchEvent) {
    const touch = event.touches[0];
    // Two fingers are used for zooming, not for swiping.
    swipeStart.current =
      event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (!swipeStart.current) return;
    const touch = event.changedTouches[0];
    const moveX = touch.clientX - swipeStart.current.x;
    const moveY = touch.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(moveX) < 50 || Math.abs(moveX) < Math.abs(moveY)) return;
    if (moveX > 0) showPrevious();
    else showNext();
  }

  return (
    <dialog
      ref={ref}
      // Lets the arrow keys keep working after a click on the photo.
      tabIndex={-1}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={(event) => {
        // A click on the dialog itself, not on its content, is on the dark area.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      // "touch-*": a sideways swipe changes the photo, not the browser page.
      className="m-auto touch-pan-y touch-pinch-zoom max-h-[calc(100dvh-2rem)] w-[min(60rem,calc(100vw-2rem))] max-w-none overflow-auto rounded-card border border-line bg-white outline-none backdrop:bg-forest-dark/70"
    >
      <div className="flex max-h-[calc(100dvh-2rem-2px)] flex-col p-4 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div aria-live="polite">
            <p className="label-small text-forest">
              Gallery / {current + 1} of {photos.length}
            </p>
            <h2 id={titleId} className="mt-2 text-[2rem] md:text-[2.5rem]">
              {photo.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current?.close()}
            className="grid size-11 shrink-0 place-items-center rounded-card border border-line text-forest transition-colors duration-200 hover:border-sage hover:bg-mist"
          >
            <svg
              viewBox="0 0 12 12"
              stroke="currentColor"
              strokeLinecap="round"
              aria-hidden="true"
              className="size-3"
            >
              <path d="m1 1 10 10M11 1 1 11" />
            </svg>
          </button>
        </div>

        {/* The whole photo is shown. The box gets lower on low screens. */}
        <div className="relative mt-4 aspect-[3/2] min-h-32 shrink">
          <Image
            key={photo.image}
            src={photo.image}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 912px, 100vw"
            className="object-contain"
          />
        </div>

        <div className="mt-4 flex justify-between gap-4">
          <button
            type="button"
            onClick={showPrevious}
            className={`${buttonClass} bg-cream text-forest hover:bg-forest hover:text-white`}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={showNext}
            className={`${buttonClass} bg-forest text-white hover:bg-forest-dark`}
          >
            Next
          </button>
        </div>
      </div>
    </dialog>
  );
}
