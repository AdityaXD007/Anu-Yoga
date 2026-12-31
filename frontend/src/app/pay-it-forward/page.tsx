import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { IntroSection } from "@/components/ui/IntroSection";
import { PageHeading } from "@/components/ui/PageHeading";
import { photoOf } from "@/data/classPages";
import { familyYogaCards, registrationFields } from "@/data/payItForward";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Pay It Forward",
  description:
    "AnuYoga shares free family yoga with the Nepal community. Read about the programme and register for updates.",
};

export default function PayItForwardPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title={"When You Learn,\nTeach. When You\nGet, Give."}
        description="AnuYoga shares free family yoga with the Nepal community."
        action={{ label: "Register for updates", href: "#register" }}
        photo={photoOf("/classes/kids-family")}
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading
          label="Pay it forward"
          title="Free family yoga in Nepal"
          description="This concept makes room for a community programme where parents and children can share movement, breathing and quiet time together."
        />
        <div className="mt-[34px] grid gap-5 md:grid-cols-2">
          {familyYogaCards.map((card) => (
            <Card key={card.title} compact tone={card.tone}>
              <h3 className="text-[2.125rem]">{card.title}</h3>
              <p className="mt-2 text-sm leading-[22px]">{card.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page py-14 md:py-19">
        <div id="register">
          <EnquiryForm
            tone="cream"
            title="Register for Free Family Yoga"
            fields={registrationFields}
            submitLabel="Submit registration"
          />
        </div>
      </section>
    </>
  );
}
