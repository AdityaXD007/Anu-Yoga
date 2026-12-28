import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Community() {
  return (
    <section className="on-dark section-space bg-forest">
      <div className="container-page">
        <SectionHeading
          onDark
          number="02"
          label="Why My Company Yoga"
          title="Rooted in care and community"
          description="An inclusive studio, mindful teaching and a local community that makes space for every body."
        />
        <ButtonLink href="/benefits" variant="light" className="mt-8">
          Benefits of yoga
        </ButtonLink>
      </div>
    </section>
  );
}
