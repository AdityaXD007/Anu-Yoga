import { Card } from "@/components/ui/Card";

type TestimonialCardProps = {
  quote: string;
  author: string;
  /** Larger quote with a smaller name, as on the Testimonials page. */
  large?: boolean;
};

export function TestimonialCard({ quote, author, large = false }: TestimonialCardProps) {
  return (
    <Card compact={large}>
      <figure className="flex flex-1 flex-col">
        <blockquote
          className={`font-serif font-medium text-ink ${large ? "mb-3 text-[2.125rem] leading-none" : "mb-6 text-[1.75rem] leading-tight"}`}
        >
          “{quote}”
        </blockquote>
        <figcaption
          className={`mt-auto text-forest ${large ? "label-small" : "label"}`}
        >
          {author}
        </figcaption>
      </figure>
    </Card>
  );
}
