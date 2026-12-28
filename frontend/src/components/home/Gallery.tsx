import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { galleryPhotos } from "@/data/gallery";

export function Gallery() {
  return (
    <section className="section-space bg-mist">
      <div className="container-page">
        <SectionHeading
          number="08"
          label="A look inside"
          title="Life at the studio"
          description="Take a look at our practice spaces and the community that fills them."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.image}
              className="relative aspect-[4/3] overflow-hidden rounded-card"
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 390px, (min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <TextLink href="/gallery" className="mt-8">
          Visit the gallery
        </TextLink>
      </div>
    </section>
  );
}
