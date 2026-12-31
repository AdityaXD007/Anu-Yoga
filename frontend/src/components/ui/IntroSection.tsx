import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

type IntroSectionProps = {
  /** Shown after the studio name, as in "AnuYoga / The practice". */
  label: string;
  /** Use \n to choose where a new line starts. */
  title: string;
  description: string;
  action?: { label: string; href: string };
  photo?: { image: string; alt: string; imagePosition?: string };
  /** Set when this is not the top of the page: a page has only one h1. */
  secondary?: boolean;
};

/** Light green section with large text on the left and, if given, a photo on the right. */
export function IntroSection({
  label,
  title,
  description,
  action,
  photo,
  secondary = false,
}: IntroSectionProps) {
  const Title = secondary ? "h2" : "h1";
  const columns = photo
    ? "min-[900px]:min-h-[424px] min-[900px]:grid-cols-2 lg:gap-12"
    : "";

  return (
    <section className="bg-mist">
      <div
        className={`container-page grid items-center gap-8 py-12 md:py-[68px] ${columns}`}
      >
        <div>
          <p className="label-small text-forest">
            <span className="normal-case">{site.name}</span>
            {` / ${label}`}
          </p>
          <Title className="mt-4 whitespace-pre-line text-[2.75rem] lg:text-[3.75rem] xl:text-[4.75rem]">
            {title}
          </Title>
          <p className="mt-4 text-[1.0625rem] leading-[26px]">{description}</p>
          {action && (
            <ButtonLink href={action.href} className="mt-[18px]">
              {action.label}
            </ButtonLink>
          )}
        </div>
        {photo && (
          <div className="group/photo relative aspect-video overflow-hidden rounded-card xl:aspect-[2/1]">
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="(min-width: 1280px) 590px, (min-width: 900px) 50vw, 100vw"
              loading={secondary ? "lazy" : "eager"}
              fetchPriority={secondary ? "auto" : "high"}
              className="object-cover transition-transform duration-300 motion-safe:group-hover/photo:scale-[1.03]"
              style={{ objectPosition: photo.imagePosition }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
