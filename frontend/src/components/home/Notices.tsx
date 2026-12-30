import { Card, CardGrid } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { notices } from "@/data/notices";

export function Notices() {
  return (
    <section className="section-space bg-mist">
      <div className="container-page">
        <SectionHeading
          number="06"
          label="Studio notices"
          title="What’s on at AnuYoga"
          description="Check the live schedule for current class times and availability."
        />
        <CardGrid>
          {notices.map((notice) => (
            <Card key={notice.title} hasLink>
              <h3 className="text-[1.75rem]">{notice.title}</h3>
              <p className="mt-3 mb-5">{notice.description}</p>
              <TextLink href={notice.href} context={notice.title} className="mt-auto">
                Find out more
              </TextLink>
            </Card>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
