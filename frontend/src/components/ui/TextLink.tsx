import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  /** Extra words for screen readers, so repeated links can be told apart. */
  context?: string;
  /** Puts an arrow to the left in front of the text. */
  back?: boolean;
  className?: string;
};

export function TextLink({
  href,
  children,
  context,
  back = false,
  className = "",
}: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 self-start py-1 text-[0.8125rem] font-semibold text-forest ${className}`}
    >
      {back && <Arrow back />}
      <span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-current">
        {children}
        {context && <span className="sr-only">: {context}</span>}
      </span>
      {!back && <Arrow />}
    </Link>
  );
}
