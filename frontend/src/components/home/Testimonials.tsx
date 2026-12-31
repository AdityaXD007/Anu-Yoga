import { CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { TextLink } from "@/components/ui/TextLink";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="section-space">
      <div className="container-page">
        <SectionHeading
          number="07"
          label="In their words"
          title="What our students say"
          description="A few reflections from people who practice with us."
        />
        <CardGrid>
          {testimonials.slice(0, 3).map((item) => (
            <TestimonialCard key={item.id} quote={item.quote} author={item.author} />
          ))}
        </CardGrid>
        <TextLink href="/testimonials" className="mt-8">
          Read more testimonials
        </TextLink>
      </div>
    </section>
  );
}
