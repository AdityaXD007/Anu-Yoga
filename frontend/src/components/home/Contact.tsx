import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  return (
    <section className="section-space bg-mist">
      <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <SectionHeading
          label="My Company Yoga"
          title="We’d love to hear from you"
          description="Ask about your first class or come and meet us in Nepal."
        />
        <ButtonLink href="/contact">Get in touch</ButtonLink>
      </div>
    </section>
  );
}
