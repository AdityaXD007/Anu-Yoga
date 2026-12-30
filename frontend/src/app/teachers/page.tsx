import type { Metadata } from "next";
import { TeacherSection } from "@/components/teachers/TeacherSection";
import { CallToAction } from "@/components/ui/CallToAction";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { IntroSection } from "@/components/ui/IntroSection";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { site } from "@/data/site";
import { applicationFields, teacherProfiles, workingTogether } from "@/data/teachers";

export const metadata: Metadata = {
  title: "Teachers",
  description:
    "Meet the yoga teachers at AnuYoga in Nepal, see what each one teaches, and apply to join our teaching team.",
};

export default function TeachersPage() {
  const [firstTeacher] = teacherProfiles;

  return (
    <>
      <IntroSection
        label={site.location}
        title="Meet Our Teachers"
        description="Get to know the people who guide our classes, and the training and experience they bring to the mat."
      />

      {teacherProfiles.map((teacher, index) => (
        <TeacherSection
          key={teacher.name}
          teacher={teacher}
          flipped={index % 2 === 1}
        />
      ))}

      <IntroSection
        secondary
        label={site.location}
        title="Join Our Teaching Team"
        description="Help us offer accessible yoga in a welcoming Nepal studio."
        action={{ label: "Start an application", href: "#application" }}
        photo={firstTeacher}
      />

      <NumberedCards
        label={
          <>
            Teach with <span className="normal-case">{site.name}</span>
          </>
        }
        title="How we work together"
        items={workingTogether}
      />

      <section className="bg-mist">
        <div className="container-page py-14 md:py-19">
          <div id="application">
            <EnquiryForm
              title="Teacher application"
              fields={applicationFields}
              submitLabel="Submit application"
            />
          </div>
        </div>
      </section>

      <CallToAction
        title="Have a question before applying?"
        description="Contact the studio to find out more."
        action={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
