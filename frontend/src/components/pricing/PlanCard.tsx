import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import type { Plan } from "@/data/pricing";

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <Card hasLink compact tone={plan.tone}>
      <p className="label-small text-forest">{plan.label}</p>
      <h3 className="mt-2 text-[2.125rem]">{plan.name}</h3>
      <p className="mt-2 text-sm leading-[22px]">{plan.description}</p>
      <p className="mt-2 mb-2 text-xs leading-5">{plan.price}</p>
      {/* mt-auto pushes the link down, so the links in a row line up. */}
      <TextLink href={plan.link.href} context={plan.name} className="mt-auto">
        {plan.link.label}
      </TextLink>
    </Card>
  );
}
