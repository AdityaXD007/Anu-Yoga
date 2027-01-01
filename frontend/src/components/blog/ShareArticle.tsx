"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { facebookIcon } from "@/components/ui/facebookIcon";

const buttonClass =
  "grid size-11 place-items-center rounded-full border border-line text-forest transition-colors duration-200 hover:border-sage hover:bg-sage";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4.5"
    >
      {children}
    </svg>
  );
}

const noChanges = () => () => {};

/** Facebook, email and copy link. "path" is the page to share, like /blog/name. */
export function ShareArticle({ path, title }: { path: string; title: string }) {
  // Only the browser knows the website's own address, so the server leaves it out.
  const origin = useSyncExternalStore(
    noChanges,
    () => window.location.origin,
    () => "",
  );
  const url = `${origin}${path}`;
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (message !== "Link copied") return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      setMessage(`The link could not be copied. You can copy it here: ${url}`);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="label-small text-forest">Share article</p>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook (opens in a new tab)"
        className={buttonClass}
      >
        <Icon>{facebookIcon}</Icon>
      </a>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}
        aria-label="Share by email"
        className={buttonClass}
      >
        <Icon>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </Icon>
      </a>
      <button type="button" onClick={copyLink} aria-label="Copy link" className={buttonClass}>
        <Icon>
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1" />
          <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
        </Icon>
      </button>
      <p role="status" className="min-w-0 text-sm text-ink wrap-anywhere">
        {message}
      </p>
    </div>
  );
}
