import type { Metadata } from "next";
import { PlanCard } from "@/components/pricing/PlanCard";
import { PageHeading } from "@/components/ui/PageHeading";
import { PageHero } from "@/components/ui/PageHero";
import { QuestionList } from "@/components/ui/QuestionList";
import { TextLink } from "@/components/ui/TextLink";
import { plans, pricingQuestions } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare single classes, class passes, memberships and private sessions at AnuYoga in Nepal, and find the option that suits your practice.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        description="Start with a single class, choose a pass, or explore membership options. Confirm current prices and terms in the live store."
        image="/images/pricing-hero.jpg"
        imageClass="object-[50%_27.5%]"
        action={{ label: "Purchase options", href: "#plans" }}
      />

      <section className="container-page py-14 md:py-19">
        <div id="plans" className="scroll-mt-6">
          <PageHeading
            label="Find the right option"
            title="Classes, passes and memberships"
            description="Price fields are editable and shown as placeholders until the live amounts are confirmed."
          />
        </div>
        <div className="mt-[34px] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-14 md:py-19">
          <PageHeading label="Before you purchase" title="Pricing questions" />
          <div className="mt-6">
            <QuestionList questions={pricingQuestions} />
          </div>
          <TextLink href="/studio-policy" className="mt-2.5">
            Read the studio policy
          </TextLink>
        </div>
      </section>
    </>
  );
}
