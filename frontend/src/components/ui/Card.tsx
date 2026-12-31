import Image from "next/image";

type CardProps = {
  children: React.ReactNode;
  image?: string;
  alt?: string;
  /** Which part of the photo stays visible when it is cropped. */
  imagePosition?: string;
  /** Set when the card contains a link: it then lifts under the mouse. */
  hasLink?: boolean;
  tone?: keyof typeof tones;
  /** 200px high photo, for cards in two columns. */
  widePhoto?: boolean;
  /** Shows a 3:1 photo whole, so nobody in it is cropped. For two columns. */
  bannerPhoto?: boolean;
  /** 24px padding at every screen size. */
  compact?: boolean;
};

const tones = { white: "bg-white", mist: "bg-mist", cream: "bg-cream" };

/** For anything that opens a page: it rises 4px with a soft shadow. */
export const cardHover =
  "transition-[translate,box-shadow] duration-300 hover:shadow-[0_8px_24px_rgb(36_72_59/0.1)] motion-safe:hover:-translate-y-1";

/** The photo inside zooms slowly. The parent needs the "group/card" class. */
export const photoHover =
  "transition-transform duration-300 motion-safe:group-hover/card:scale-[1.04]";

/** Card, white by default. It fills its grid cell, so cards in a row have equal height. */
export function Card({
  children,
  image,
  alt = "",
  imagePosition,
  hasLink = false,
  tone = "white",
  widePhoto = false,
  bannerPhoto = false,
  compact = false,
}: CardProps) {
  const photoShape = bannerPhoto
    ? "aspect-[3/1]"
    : widePhoto
      ? "h-[200px]"
      : "aspect-[4/3]";

  return (
    <article
      className={`group/card flex h-full flex-col overflow-hidden rounded-card border border-line ${tones[tone]} ${hasLink ? cardHover : ""}`}
    >
      {image && (
        <div className={`relative shrink-0 overflow-hidden ${photoShape}`}>
          <Image
            src={image}
            alt={alt}
            fill
            sizes={
              widePhoto || bannerPhoto
                ? "(min-width: 1280px) 590px, (min-width: 768px) 50vw, 100vw"
                : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className={`object-cover ${hasLink ? photoHover : ""}`}
            style={{ objectPosition: imagePosition }}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 ${compact ? "" : "lg:p-7"}`}>{children}</div>
    </article>
  );
}

/** 1 column on phones, 2 on tablets, 3 on desktops. */
export function CardGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  );
}
