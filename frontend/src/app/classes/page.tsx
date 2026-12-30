import type { Metadata } from "next";
import { ClassCard } from "@/components/classes/ClassCard";
import { CallToAction } from "@/components/ui/CallToAction";
import { PageHeading } from "@/components/ui/PageHeading";
import { PageHero } from "@/components/ui/PageHero";
import { allClasses } from "@/data/classes";

export const metadata: Metadata = {
  title: "Yoga Classes",
  description:
    "Explore eight types of yoga class at AnuYoga in Nepal and online, from quiet Yin and gentle Stretch to flowing Vinyasa, private and family sessions.",
};

const scheduleLink = { label: "View the schedule", href: "/schedule" };

export default function ClassesPage() {
  return (
    <>
      <PageHero
        tall
        title="Classes"
        description="From quiet stillness to a more energetic flow, find in-studio and online yoga for different needs and experience levels."
        image="/images/classes/virtual.jpg"
        imageClass="object-[50%_59%]"
        action={scheduleLink}
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading
          label="The practice"
          title="Explore all eight class types"
          description="Choose a style, learn what to expect and find the next step to book."
        />
        <div className="mt-[34px] grid gap-x-[22px] gap-y-6 md:grid-cols-2 md:gap-y-[34px]">
          {allClasses.map((item) => (
            <ClassCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <CallToAction
        title="Make time for your practice"
        description="Find a class that feels right for you, in Nepal or online."
        action={scheduleLink}
      />
    </>
  );
}
