import type { Metadata } from "next";
import { CallToAction } from "@/components/ui/CallToAction";
import { IntroSection } from "@/components/ui/IntroSection";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { PageHeading } from "@/components/ui/PageHeading";
import { TextLink } from "@/components/ui/TextLink";
import { bookingSteps } from "@/data/howToBook";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "How to Book Classes",
  description:
    "Six steps to book a yoga class with AnuYoga in Nepal, from creating an account to arriving on the mat.",
};

export default function HowToBookPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="How to Book Classes"
        description="Use the studio’s booking page to find and reserve a class."
        action={{ label: "Book Now", href: "/book" }}
      />

      <NumberedCards
        label="Booking guide"
        title="From account setup to the mat"
        numberPrefix="Step"
        twoColumns
        items={bookingSteps}
      />

      <section className="bg-mist">
        <div className="container-page py-14 md:py-19">
          <PageHeading
            label="Before your visit"
            title="Coming to the studio for the first time?"
            description="Check the studio address before your visit. Confirm what equipment you’ll need and arrive five to ten minutes early."
          />
          <TextLink href="/studio-policy" className="mt-6 min-h-11">
            Read the studio policy
          </TextLink>
        </div>
      </section>

      <CallToAction
        title="Ready to book?"
        description="Open the live timetable and choose an in-studio or online class."
        action={{ label: "Book Now", href: "/book" }}
      />
    </>
  );
}
