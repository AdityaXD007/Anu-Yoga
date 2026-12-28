import { Card, CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
          {testimonials.map((item) => (
            <Card key={item.id}>
              <figure className="flex flex-1 flex-col">
                <blockquote className="mb-6 font-serif text-[1.75rem] leading-tight font-medium text-ink">
                  “{item.quote}”
                </blockquote>
                <figcaption className="label mt-auto text-forest">
                  {item.author}
                </figcaption>
              </figure>
            </Card>
          ))}
        </CardGrid>
        <TextLink href="/testimonials" className="mt-8">
          Read more testimonials
        </TextLink>
      </div>
    </section>
  );
}
