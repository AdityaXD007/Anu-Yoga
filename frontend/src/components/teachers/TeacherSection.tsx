import Image from "next/image";
import { Biography } from "@/components/teachers/Biography";
import type { TeacherProfile } from "@/data/teachers";

type TeacherSectionProps = {
  teacher: TeacherProfile;
  /** Green background with the photo on the right, for every second teacher. */
  flipped: boolean;
};

export function TeacherSection({ teacher, flipped }: TeacherSectionProps) {
  return (
    <section className={flipped ? "bg-mist" : ""}>
      <div className="container-page grid items-center gap-7 py-10 min-[900px]:grid-cols-2 min-[900px]:gap-12 min-[900px]:py-11">
        {/* The photo comes first in the code, so it is on top on small screens. */}
        <div
          className={`relative aspect-[577/380] overflow-hidden rounded-card ${
            flipped ? "min-[900px]:order-last" : ""
          }`}
        >
          <Image
            src={teacher.image}
            alt={teacher.alt}
            fill
            sizes="(min-width: 1280px) 577px, (min-width: 900px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: teacher.imagePosition }}
          />
        </div>
        <div>
          <p className="label-small text-forest">{teacher.name}</p>
          <h2 className="mt-3 text-[2.5rem] lg:text-[3.5625rem]">{teacher.name}</h2>
          <p className="label-small mt-3 text-forest">{teacher.role}</p>
          <p className="mt-3 text-[0.9375rem] leading-[23px]">{teacher.shortBiography}</p>
          <h3 className="label-small mt-3 font-sans text-forest">Qualifications</h3>
          <p className="mt-3 text-[0.8125rem] leading-5">{teacher.qualifications}</p>
          <h3 className="label-small mt-3 font-sans text-forest">
            Teaching specialties
          </h3>
          <p className="mt-3 text-[0.8125rem] leading-5">
            {teacher.specialties.join(" · ")}
          </p>
          <Biography teacherName={teacher.name} text={teacher.fullBiography} />
        </div>
      </div>
    </section>
  );
}
