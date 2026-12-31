import type { Metadata } from "next";
import { BenefitIcon } from "@/components/benefits/BenefitIcon";
import { CallToAction } from "@/components/ui/CallToAction";
import { IntroSection } from "@/components/ui/IntroSection";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { benefits } from "@/data/benefits";
import { photoOf } from "@/data/classPages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Benefits of Yoga",
  description:
    "See how yoga can make time for movement, breathing and rest, and find a class that suits your pace at AnuYoga in Nepal.",
};

export default function BenefitsPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="Benefits of Yoga"
        description="Yoga makes time for movement, breathing and rest. The benefits you notice will depend on your practice and what feels right for your body."
        photo={photoOf("/classes/hatha")}
      />

      <NumberedCards
        label="Move · Breathe · Rest"
        title="Ways yoga can support wellbeing"
        items={benefits.map((benefit) => ({
          ...benefit,
          icon: <BenefitIcon name={benefit.icon} />,
        }))}
      />

      <CallToAction
        title="Find a practice that feels right"
        description="Start with a class that suits your pace."
        action={{ label: "Explore classes", href: "/classes" }}
      />
    </>
  );
}
