import Image from "next/image";
import Link from "next/link";
import { cardHover, photoHover } from "@/components/ui/Card";
import type { Photo } from "@/data/classPages";

/** Photos in a row that all open the same page. */
export function PhotoLinks({
  photos,
  href,
  linkText,
}: {
  photos: Photo[];
  href: string;
  /** Read by screen readers after the photo's description. */
  linkText: string;
}) {
  return (
    <ul className="grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <li key={photo.image}>
          <Link
            href={href}
            className={`group/card relative block aspect-[385/250] overflow-hidden rounded-card ${cardHover}`}
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className={`object-cover ${photoHover}`}
              style={{ objectPosition: photo.imagePosition }}
            />
            <span className="sr-only">. {linkText}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
