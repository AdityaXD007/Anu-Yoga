import type { Metadata } from "next";
import Image from "next/image";
import { MapPanel } from "@/components/contact/MapPanel";
import { Newsletter } from "@/components/home/Newsletter";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { IntroSection } from "@/components/ui/IntroSection";
import { TextLink } from "@/components/ui/TextLink";
import { contactCards, contactFields, socialButtons } from "@/data/contact";
import { studioRoom } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Ask AnuYoga in Nepal about classes, bookings, private sessions or your first visit to the studio.",
};

export default function ContactPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="Get in Touch"
        description="Have a question about classes, bookings or your first visit? Email or message the studio and we’ll help you get started."
      />

      <section className="container-page py-14 md:py-19">
        <div className="grid gap-[22px] md:grid-cols-3">
          {contactCards.map((card) => (
            <Card key={card.title} compact hasLink={card.links.length > 0}>
              <h2 className="text-[2.125rem]">{card.title}</h2>
              <p className="mt-2 text-sm leading-[22px] wrap-anywhere">{card.text}</p>
              {card.links.map((link) => (
                <TextLink
                  key={link.label}
                  href={link.href}
                  className="mt-2 max-md:min-h-11 pointer-coarse:min-h-11"
                >
                  {link.label}
                </TextLink>
              ))}
            </Card>
          ))}
        </div>

        <div className="mt-[34px] grid gap-[22px] lg:grid-cols-[616fr_562fr]">
          <EnquiryForm title="Send us a message" fields={contactFields} />
          <div className="flex flex-col gap-3.5">
            <MapPanel />
            <div className="relative min-h-[213px] overflow-hidden rounded-card max-lg:aspect-[3/2] lg:flex-1">
              <Image
                src={studioRoom.image}
                alt={studioRoom.alt}
                fill
                sizes="(min-width: 1280px) 562px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {socialButtons.length > 0 && (
          <div className="mt-[34px] flex flex-wrap gap-2.5">
            {socialButtons.map((item) => (
              <ButtonLink key={item.label} href={item.href} variant="light">
                {item.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </section>

      <Newsletter />
    </>
  );
}
