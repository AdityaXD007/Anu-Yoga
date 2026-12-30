import Image from "next/image";
import { CallToAction } from "@/components/ui/CallToAction";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { IntroSection } from "@/components/ui/IntroSection";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { PageHeading } from "@/components/ui/PageHeading";
import { QuestionList } from "@/components/ui/QuestionList";
import type { ClassPage } from "@/data/classPages";

const photoSizes = "(min-width: 1280px) 590px, (min-width: 768px) 50vw, 100vw";

/** The layout shared by all eight class pages. */
export function ClassDetail({ page }: { page: ClassPage }) {
  const { steps, why, questions, enquiry } = page;

  return (
    <>
      <IntroSection
        label="The practice"
        title={page.title}
        description={page.intro}
        action={
          enquiry
            ? { label: "Start an enquiry", href: "#enquiry" }
            : { label: "Book a class", href: "/book" }
        }
        photo={page.photo}
      />

      <NumberedCards {...steps} />

      <section className="bg-mist">
        <div className="container-page grid items-center gap-8 py-14 md:grid-cols-2 md:py-19 lg:gap-6">
          <div>
            <PageHeading
              label="Why practice"
              title={why.title}
              description={why.description}
            />
          </div>
          <div className="relative aspect-video overflow-hidden rounded-card xl:aspect-auto xl:h-[260px]">
            <Image
              src={why.photo.image}
              alt={why.photo.alt}
              fill
              sizes={photoSizes}
              className="object-cover"
              style={{ objectPosition: why.photo.imagePosition }}
            />
          </div>
        </div>
      </section>

      {questions && (
        <section className="bg-white">
          <div className="container-page py-14 md:py-19">
            <PageHeading label={questions.label} title={questions.title} />
            <div className="mt-6">
              <QuestionList questions={questions.items} />
            </div>
          </div>
        </section>
      )}

      {enquiry && (
        <section className="bg-stone">
          <div className="container-page py-14 md:py-19">
            <div id="enquiry">
              <EnquiryForm title={enquiry.title} fields={enquiry.fields} />
            </div>
          </div>
        </section>
      )}

      <CallToAction
        title={page.closingTitle}
        description={
          enquiry
            ? "Talk to the studio about what you have in mind."
            : "See the live timetable for class times and booking."
        }
        action={
          enquiry
            ? { label: "Contact the studio", href: "/contact" }
            : { label: "Book a class", href: "/book" }
        }
      />
    </>
  );
}
