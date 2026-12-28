"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Background video with a pause/play button. The poster (children) sits behind
 * the video, so it shows while the video loads, if the video fails, and when
 * the visitor asks their device for less motion. Only the "hero-media" box is
 * flipped and moved; the button stays outside it.
 */
export function HeroVideo({ children }: { children: React.ReactNode }) {
  const allowsMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(motionQuery).matches,
    () => false, // On the server: poster only.
  );
  const video = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const showVideo = allowsMotion && !hasFailed;

  function togglePlay() {
    if (!video.current) return;
    if (video.current.paused) {
      // If the browser refuses to play, the button simply keeps saying "Play".
      video.current.play().catch(() => {});
    } else {
      video.current.pause();
    }
  }

  return (
    <>
      <div className="hero-media">
        {children}
        {showVideo && (
          <video
            ref={video}
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => {
              setHasStarted(true);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            onError={() => setHasFailed(true)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${hasStarted ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      {showVideo && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          className="absolute right-4 bottom-4 z-20 grid size-10 place-items-center rounded-full border border-forest bg-white/90 text-forest transition-colors hover:bg-white"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4">
            <path d={isPlaying ? "M4 3h3v10H4zM9 3h3v10H9z" : "M4.5 2.5v11l9-5.5z"} />
          </svg>
        </button>
      )}
    </>
  );
}
