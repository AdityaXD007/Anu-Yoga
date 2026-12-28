import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  /** Extra words for screen readers, so repeated links can be told apart. */
  context?: string;
  className?: string;
};

export function TextLink({ href, children, context, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 self-start py-1 text-sm font-medium text-forest underline-offset-4 hover:underline ${className}`}
    >
      <span>
        {children}
        {context && <span className="sr-only">: {context}</span>}
      </span>
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
