import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

export function ScheduleHero() {
  return (
    <section className="relative flex overflow-hidden bg-cream md:min-h-[348px] md:items-center">
      <div className="schedule-hero-media">
        <Image
          src="/images/schedule-hero.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[60%_31%] xl:object-center"
        />
      </div>
      <div className="schedule-hero-overlay" />

      <div className="container-page relative z-10 pt-60 pb-12 md:py-10">
        <div className="md:max-w-[27rem] lg:max-w-[32.5rem]">
          <p className="label-small text-forest normal-case">
            {site.name} / {site.location.toUpperCase()}
          </p>
          <h1 className="mt-3.5 text-[2.75rem] md:text-[3.75rem] lg:text-[4.75rem]">
            Class Schedule
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-7 text-ink">
            Browse the timetable layout for in-studio and online classes. Live class
            details will be added before launch.
          </p>
          <ButtonLink href="/book" className="mt-4">
            Book Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
