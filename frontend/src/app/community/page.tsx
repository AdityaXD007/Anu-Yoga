import type { Metadata } from "next";
import { PhotoLinks } from "@/components/community/PhotoLinks";
import { CallToAction } from "@/components/ui/CallToAction";
import { IntroSection } from "@/components/ui/IntroSection";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { PageHeading } from "@/components/ui/PageHeading";
import { communityHero, communityPhotos, waysToGetTogether } from "@/data/community";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Community",
  description:
    "Meet the AnuYoga community in Nepal: workshops and events, group practice, and free family yoga.",
};

export default function CommunityPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="Our Community"
        description="Our Nepal studio brings people together to move, learn and look after each other."
        action={{ label: "See how we give back", href: "/pay-it-forward" }}
        photo={communityHero}
      />

      <NumberedCards
        label="Beyond the mat"
        title="Ways to get together"
        items={waysToGetTogether}
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading label="Studio life" title="Moments from our community" />
        <div className="mt-[34px]">
          <PhotoLinks
            photos={communityPhotos}
            href="/gallery"
            linkText="Open the gallery"
          />
        </div>
      </section>

      <CallToAction
        title="Keep in touch"
        description="Find the studio on Instagram for events, updates and practice tips."
        // Opens the Contact page until the Instagram address is in data/site.ts.
        action={{ label: "Follow on Instagram", href: site.instagram ?? "/contact" }}
      />
    </>
  );
}
