import { Card, CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { teachers } from "@/data/teachers";

export function Teachers() {
  return (
    <section className="section-space border-t border-line">
      <div className="container-page">
        <SectionHeading
          number="05"
          label="The people behind the practice"
          title="Meet your teachers"
          description="Get to know the people who guide our classes."
        />
        <CardGrid>
          {teachers.map((teacher) => (
            <Card
              key={teacher.name}
              image={teacher.image}
              alt={teacher.alt}
              imagePosition={teacher.imagePosition}
              hasLink
            >
              <h3 className="text-[2rem]">{teacher.name}</h3>
              <p className="mt-3 mb-5">{teacher.role}</p>
              <TextLink href="/teachers" context={teacher.name} className="mt-auto">
                Meet the team
              </TextLink>
            </Card>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
