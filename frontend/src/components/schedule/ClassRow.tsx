import { ButtonLink } from "@/components/ui/Button";
import type { ScheduledClass } from "@/data/schedule";

export function ClassRow({ item }: { item: ScheduledClass }) {
  return (
    <li className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-sage hover:shadow-[0_4px_16px_rgb(36_72_59/0.07)] md:min-h-[86px] md:flex-row md:items-center md:gap-0 md:py-0">
      <div className="md:w-[167px] md:shrink-0">
        <p className="label-small text-forest">Time slot</p>
        <p className="mt-0.5 text-[0.8125rem] leading-5">{item.time}</p>
      </div>
      <div className="md:flex-1">
        <h4 className="font-serif text-[1.8125rem] leading-none font-medium text-ink">
          {item.name}
        </h4>
        <p className="mt-1 text-xs leading-5">
          {item.details.map((detail, index) => (
            <span key={detail}>
              {index > 0 && <span className="mx-1.5">/</span>}
              {detail}
            </span>
          ))}
        </p>
      </div>
      <ButtonLink href="/book" variant="light">
        <span>
          Book Now<span className="sr-only">: {item.name}</span>
        </span>
      </ButtonLink>
    </li>
  );
}
