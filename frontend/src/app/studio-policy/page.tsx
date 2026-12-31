import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/PageHeading";
import { PageHero } from "@/components/ui/PageHero";
import { QuestionList } from "@/components/ui/QuestionList";
import { fullTermsNote, policyTopics } from "@/data/studioPolicy";

export const metadata: Metadata = {
  title: "Studio Policy",
  description:
    "Read the AnuYoga studio terms for bookings, passes and studio access in Nepal before your visit.",
};

export default function StudioPolicyPage() {
  return (
    <>
      <PageHero
        short
        title="Studio Policy"
        description="Read the terms for bookings, passes and studio access before your visit."
        image="/images/studio-policy-hero.jpg"
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading
          label="Studio terms and conditions"
          title="Before you book or attend"
          description="Open a topic to read a summary. The live policy is the source for the complete terms."
        />
        <div className="mt-[34px]">
          <QuestionList compact questions={policyTopics} />
        </div>
        <p className="mt-9 text-[0.8125rem] font-semibold text-forest">
          {fullTermsNote}
        </p>
      </section>
    </>
  );
}
