import { Card, CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { practicePoints } from "@/data/practice";

export function Practice() {
  return (
    <section className="section-space bg-mist">
      <div className="container-page">
        <SectionHeading
          number="03"
          label="Our approach"
          title="About our practice"
          description="We bring together physical practice and mindfulness. Join us in our Nepal studio or livestream a class from home."
        />
        <CardGrid>
          {practicePoints.map((point) => (
            <Card key={point.title}>
              <h3 className="text-[1.75rem]">{point.title}</h3>
              <p className="mt-3">{point.description}</p>
            </Card>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
