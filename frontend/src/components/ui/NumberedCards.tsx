import { Card } from "@/components/ui/Card";
import { PageHeading } from "@/components/ui/PageHeading";
import { TextLink } from "@/components/ui/TextLink";

type NumberedCardsProps = {
  label: React.ReactNode;
  title: string;
  /** White background instead of cream. */
  onWhite?: boolean;
  /** Word before each number, as in "Step 01". */
  numberPrefix?: string;
  /** Never more than two cards in a row. */
  twoColumns?: boolean;
  items: {
    title: string;
    description: string;
    link?: { label: string; href: string };
    /** Small icon above the number. */
    icon?: React.ReactNode;
    /** Card colour, white if not given. */
    tone?: "mist" | "cream";
    /** Wide 3:1 photo at the top of the card. */
    image?: string;
    alt?: string;
  }[];
};

/** Section with a heading and cards numbered 01, 02, 03... */
export function NumberedCards({
  label,
  title,
  onWhite = false,
  numberPrefix,
  twoColumns = false,
  items,
}: NumberedCardsProps) {
  // Three or six cards fill rows of three. Other numbers look best in twos.
  const columns = items.length % 3 === 0 && !twoColumns ? "lg:grid-cols-3" : "";

  return (
    <section className={onWhite ? "bg-white" : ""}>
      <div className="container-page py-14 md:py-19">
        <PageHeading label={label} title={title} />
        <div
          className={`mt-[34px] grid gap-x-[22px] gap-y-6 md:grid-cols-2 md:gap-y-[34px] ${columns}`}
        >
          {items.map((item, index) => (
            <Card
              key={item.title}
              compact
              hasLink={Boolean(item.link)}
              tone={item.tone}
              bannerPhoto
              image={item.image}
              alt={item.alt}
            >
              {item.icon && <div className="-mt-1 mb-[22px] text-forest">{item.icon}</div>}
              <p className="label-small text-forest">
                {numberPrefix && `${numberPrefix} `}0{index + 1}
              </p>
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
  );
}
