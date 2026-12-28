import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Newsletter() {
  return (
    <section className="section-space bg-white">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          label="Studio letters"
          title="A little more peace in your inbox"
          description="Hear about classes, workshops and what’s happening in the studio."
        />
        <NewsletterForm />
      </div>
    </section>
  );
}
