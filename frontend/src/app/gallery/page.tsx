import type { Metadata } from "next";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { CallToAction } from "@/components/ui/CallToAction";
import { IntroSection } from "@/components/ui/IntroSection";
import { PageHeading } from "@/components/ui/PageHeading";
import { studioPhotos } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Gallery",
  description:
    "Look around the AnuYoga studio in Nepal: our practice spaces, classes, teachers and community in photos.",
};

export default function GalleryPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="Our Gallery"
        description="See the spaces where we practice, the people who teach and the community that brings it all together."
      />

      <section className="container-page py-14 md:py-19">
        <PageHeading
          label={
            <>
              Life at <span className="normal-case">{site.name}</span>
            </>
          }
          title="Around the studio"
          description="Select a photo to see it larger."
        />
        <div className="mt-[34px]">
          <PhotoGallery photos={studioPhotos} />
        </div>
      </section>

      <CallToAction
        title="Come see the studio in person"
        description="Find the studio in Nepal. The street address will be added before launch."
        action={{ label: "Plan your visit", href: "/contact" }}
      />
    </>
  );
}
