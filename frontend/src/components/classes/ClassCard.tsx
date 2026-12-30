import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import type { YogaClass } from "@/data/classes";

// On phones and other touch screens each link is at least 44px high.
const linkClass = "max-md:min-h-11 pointer-coarse:min-h-11";

export function ClassCard({ item }: { item: YogaClass }) {
  return (
    <Card
      hasLink
      compact
      widePhoto
      image={item.image}
      alt={item.alt}
      imagePosition={item.imagePosition}
    >
      <p className="label-small text-forest">{item.tag}</p>
      <h3 className="mt-2 text-[2.125rem]">{item.name}</h3>
      <p className="mt-2 text-sm leading-[22px]">{item.description}</p>
      <p className="mt-2 mb-2 text-xs leading-5">{item.detail}</p>
      <div className="mt-auto flex flex-col md:gap-2 pointer-coarse:gap-0">
        <TextLink href={item.href} context={item.name} className={linkClass}>
          Explore class
        </TextLink>
        <TextLink
          href={item.byEnquiry ? item.href : "/book"}
          context={item.name}
          className={linkClass}
        >
          Book Now
        </TextLink>
      </div>
    </Card>
  );
}
