import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

type PageHeroProps = {
  title: string;
  description: string;
  image: string;
  /** Tailwind classes that choose which part of the photo stays visible. */
  imageClass?: string;
  action?: { label: string; href: string };
  /** 424px high instead of 348px, with slightly wider text. */
  tall?: boolean;
  /** 285px high instead of 348px, for a hero without a button. */
  short?: boolean;
};

const heights = {
  tall: "md:min-h-[424px]",
  short: "md:min-h-[285px] md:items-center",
  normal: "md:min-h-[348px] md:items-center",
};

/** Photo, title, short text and an optional button at the top of an inner page. */
export function PageHero({
  title,
  description,
  image,
  imageClass = "",
  action,
  tall = false,
  short = false,
}: PageHeroProps) {
  const size = tall ? "tall" : short ? "short" : "normal";

  return (
    <section
      className={`relative flex overflow-hidden bg-cream ${heights[size]}`}
    >
      <div className="page-hero-media">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className={`object-cover ${imageClass}`}
        />
      </div>
      <div className="page-hero-overlay" />

      <div
        className={`container-page relative z-10 pt-60 pb-12 ${tall ? "md:py-[67px]" : "md:py-10"}`}
      >
        <div
          className={`md:max-w-[27rem] lg:max-w-[32.5rem] ${
            tall ? "xl:max-w-[35rem]" : short ? "xl:max-w-[37.5rem]" : ""
          }`}
        >
          <p className="label-small text-forest normal-case">
            {site.name} / {site.location.toUpperCase()}
          </p>
          <h1 className="mt-3.5 text-[2.75rem] md:text-[3.75rem] lg:text-[4.75rem]">
            {title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-7 text-ink">{description}</p>
          {action && (
            <ButtonLink href={action.href} className="mt-4">
              {action.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
