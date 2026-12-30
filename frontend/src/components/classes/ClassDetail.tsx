import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { CallToAction } from "@/components/ui/CallToAction";
import { Card } from "@/components/ui/Card";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { PageHeading } from "@/components/ui/PageHeading";
import { QuestionList } from "@/components/ui/QuestionList";
import { TextLink } from "@/components/ui/TextLink";
import type { ClassPage } from "@/data/classPages";
import { site } from "@/data/site";

const photoSizes = "(min-width: 1280px) 590px, (min-width: 768px) 50vw, 100vw";

/** The layout shared by all eight class pages. */
export function ClassDetail({ page }: { page: ClassPage }) {
  const { steps, why, questions, enquiry } = page;
  // An even number of cards looks best in two columns, three in three.
  const columns = steps.items.length % 2 === 0 ? "" : "lg:grid-cols-3";

  return (
    <>
      <section className="bg-mist">
        <div className="container-page grid items-center gap-8 py-12 md:py-[68px] min-[900px]:min-h-[424px] min-[900px]:grid-cols-2 lg:gap-12">
          <div>
            <p className="label-small text-forest">
              <span className="normal-case">{site.name}</span> / The practice
            </p>
            <h1 className="mt-4 text-[2.75rem] lg:text-[3.75rem] xl:text-[4.75rem]">
              {page.title}
            </h1>
            <p className="mt-4 text-[1.0625rem] leading-[26px]">{page.intro}</p>
            <ButtonLink href={enquiry ? "#enquiry" : "/book"} className="mt-[18px]">
              {enquiry ? "Start an enquiry" : "Book a class"}
            </ButtonLink>
          </div>
          <div className="group/photo relative aspect-video overflow-hidden rounded-card xl:aspect-[2/1]">
            <Image
              src={page.photo.image}
              alt={page.photo.alt}
              fill
              sizes="(min-width: 1280px) 590px, (min-width: 900px) 50vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover transition-transform duration-300 motion-safe:group-hover/photo:scale-[1.03]"
              style={{ objectPosition: page.photo.imagePosition }}
            />
          </div>
        </div>
      </section>

      <section className={steps.onWhite ? "bg-white" : ""}>
        <div className="container-page py-14 md:py-19">
          <PageHeading label={steps.label} title={steps.title} />
          <div
            className={`mt-[34px] grid gap-x-[22px] gap-y-6 md:grid-cols-2 md:gap-y-[34px] ${columns}`}
          >
            {steps.items.map((item, index) => (
              <Card key={item.title} compact hasLink={Boolean(item.link)}>
                <p className="label-small text-forest">0{index + 1}</p>
                <h3 className="mt-2 text-[2.125rem]">{item.title}</h3>
                <p className="mt-2 text-sm leading-[22px]">{item.description}</p>
                {item.link && (
                  <TextLink
                    href={item.link.href}
                    className="mt-2 max-md:min-h-11 pointer-coarse:min-h-11"
                  >
                    {item.link.label}
                  </TextLink>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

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
