import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function Welcome() {
  return (
    <section className="section-space">
      <div className="container-page grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src="/images/gallery/studio-interior.jpg"
            alt="Calm studio with yoga mats, bolsters and plants in soft sunlight"
            fill
            sizes="(min-width: 1280px) 570px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            number="01"
            label="Welcome"
            title="A space to come back to yourself"
            description="My Company Yoga is a boutique studio and a local community. Whatever brings you to the mat, you’ll find time to move, breathe and reconnect without pressure to keep up."
          />
          <TextLink href="/community" className="mt-6">
            Get to know our community
          </TextLink>
        </div>
      </div>
    </section>
  );
}
