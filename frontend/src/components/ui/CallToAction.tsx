import { ButtonLink } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/PageHeading";
import { site } from "@/data/site";

type CallToActionProps = {
  title: string;
  description: string;
  action: { label: string; href: string };
};

/** Light green band with one button, at the end of a page. */
export function CallToAction({ title, description, action }: CallToActionProps) {
  return (
    <section className="bg-mist">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-[53px] md:flex-row md:items-center">
        <div>
          <PageHeading
            label={<span className="normal-case">{site.name}</span>}
            title={title}
            description={description}
          />
        </div>
        <ButtonLink href={action.href}>{action.label}</ButtonLink>
      </div>
    </section>
  );
}
