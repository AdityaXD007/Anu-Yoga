import type { Metadata } from "next";
import Image from "next/image";
import { ScheduleHero } from "@/components/schedule/ScheduleHero";
import { WeekPlanner } from "@/components/schedule/WeekPlanner";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Class Schedule",
  description:
    "Browse the weekly timetable layout for in-studio and online yoga classes at AnuYoga in Nepal. Live class details will be added before launch.",
};

export default function SchedulePage() {
  return (
    <>
      <ScheduleHero />
      <section className="container-page py-14 md:py-19">
        <p className="label-small text-forest">Weekly planner</p>
        <h2 className="mt-3 text-[clamp(2.25rem,4vw+0.5rem,3.4375rem)]">
          Browse the week
        </h2>
        <p className="mt-3">
          Timetable preview only. Example rows show the layout, not scheduled classes or
          available spots.
        </p>

        <WeekPlanner />

        <div className="relative mt-[34px] h-36 overflow-hidden rounded-card md:h-[235px]">
          <Image
            src="/images/schedule-planner.jpg"
            alt="Laptop showing a weekly calendar beside a rolled yoga mat, with the studio behind"
            fill
            sizes="(min-width: 1264px) 1200px, (min-width: 768px) 100vw, 440px"
            // On phones only part of the photo fits: the laptop and the mat.
            className="object-cover object-[93%_55%] md:object-[50%_55%]"
          />
        </div>
        <TextLink href="/how-to-book" className="mt-8">
          How to book a class
        </TextLink>
      </section>
    </>
  );
}
