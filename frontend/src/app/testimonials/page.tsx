import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction } from "@/components/ui/CallToAction";
import { IntroSection } from "@/components/ui/IntroSection";
import { PageHeading } from "@/components/ui/PageHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what people have shared about practising with AnuYoga in Nepal, and find a class for your first visit.",
};

export default function TestimonialsPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="What Our Students Say"
        description="Read what people have shared about practising with AnuYoga."
        action={{ label: "Find the studio", href: "/contact" }}
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading label="From our students" title="In their own words" />
        <div className="mt-[34px] grid gap-x-[22px] gap-y-6 md:grid-cols-2 md:gap-y-[34px] lg:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} large quote={item.quote} author={item.author} />
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-14 md:py-19">
          <div className="relative h-52 overflow-hidden rounded-card md:h-[340px]">
            <Image
              src="/images/testimonials-studio.jpg"
              alt="Sunlit studio with yoga mats, bolsters and plants, and mountains outside the windows"
              fill
              sizes="(min-width: 1264px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <CallToAction
        title="Bring your own experience to the mat"
        description="Find a time and style that feels right for your first visit."
        action={{ label: "Book your first class", href: "/book" }}
      />
    </>
  );
}
