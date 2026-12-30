import { Card, CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { yogaClasses } from "@/data/classes";

export function Classes() {
  return (
    <section className="section-space">
      <div className="container-page">
        <SectionHeading
          number="04"
          label="Explore the practice"
          title="Find your kind of yoga"
          description="Start with the pace and style that feel right today."
        />
        <CardGrid>
          {yogaClasses.map((item) => (
            <Card key={item.name} image={item.image} alt={item.alt} hasLink>
              <p className="label text-forest">{item.tag}</p>
              <h3 className="mt-3 text-[2rem]">{item.name}</h3>
              <p className="mt-3">{item.description}</p>
              <p className="mt-3 mb-5 text-sm">{item.detail}</p>
              <TextLink href={item.href} context={item.name} className="mt-auto">
                Explore class
              </TextLink>
            </Card>
          ))}
        </CardGrid>
        <TextLink href="/classes" className="mt-8">
          Explore all classes
        </TextLink>
      </div>
    </section>
  );
}
