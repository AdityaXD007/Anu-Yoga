"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PhotoViewer } from "@/components/gallery/PhotoViewer";
import { photoHover } from "@/components/ui/Card";
import type { GalleryPhoto } from "@/data/gallery";

/** Space under each photo for its label and the gap to the next photo. */
const labelSpace = 44;

/**
 * Photos that open in a large viewer. 1 column on phones and 2 on tablets.
 * On desktops there are 3 columns with photos of different heights: the grid
 * has many thin rows, and each photo takes as many rows as it is high.
 */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const openedFrom = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);

  function open(index: number, button: HTMLButtonElement) {
    openedFrom.current = button;
    setCurrent(index);
    dialog.current?.showModal();
  }

  return (
    <div className="@container">
      {/* One row is 1/386 of a column: (page width - two 22px gaps) / 3 / 386. */}
      <ul className="grid gap-x-[22px] gap-y-6 md:grid-cols-2 lg:auto-rows-[calc((100cqw-44px)/1158)] lg:grid-flow-dense lg:grid-cols-3 lg:gap-y-0">
        {photos.map((photo, index) => (
          <li
            key={photo.title}
            className="lg:col-start-(--column) lg:row-end-(--rows)"
            style={
              {
                "--column": (index % 3) + 1,
                "--rows": `span ${photo.height + labelSpace}`,
                "--shape": `386 / ${photo.height}`,
              } as React.CSSProperties
            }
          >
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => open(index, event.currentTarget)}
              className="group/card block w-full rounded-card text-left"
            >
              <span className="relative block aspect-[3/2] overflow-hidden rounded-card lg:aspect-(--shape)">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className={`object-cover ${photoHover}`}
                  style={{ objectPosition: photo.imagePosition }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 flex h-9 -translate-1/2 items-center gap-2.5 rounded-card border border-line bg-white px-3.5 text-[0.6875rem] font-semibold whitespace-nowrap text-forest opacity-0 transition-opacity duration-200 group-hover/card:opacity-100 group-focus-visible/card:opacity-100 pointer-coarse:hidden"
                >
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    className="size-3"
                  >
                    <rect x=".75" y=".75" width="10.5" height="10.5" rx="1" />
                    <circle cx="4" cy="4" r="1" />
                    <path d="m1.5 10.5 6-5 3.5 3" />
                  </svg>
                  Preview image
                </span>
              </span>
              <span className="label-small mt-2 block text-forest">{photo.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <PhotoViewer
        ref={dialog}
        photos={photos}
        current={current}
        onChange={setCurrent}
        onClose={() => openedFrom.current?.focus()}
      />
    </div>
  );
}
