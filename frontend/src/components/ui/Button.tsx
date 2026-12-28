import Link from "next/link";

const variants = {
  dark: "bg-forest text-white hover:bg-forest-dark",
  light: "border border-line bg-cream text-forest hover:bg-white",
  sage: "bg-sage text-forest-dark hover:bg-mist",
};

type SharedProps = {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

function buttonClass(variant: keyof typeof variants, className: string) {
  return `inline-flex min-h-12 items-center justify-center gap-3 rounded-card px-6 text-sm font-medium whitespace-nowrap transition-colors ${variants[variant]} ${className}`;
}

/** A link that looks like a button: use it to go to another page. */
export function ButtonLink({
  href,
  children,
  variant = "dark",
  className = "",
  onClick,
}: SharedProps & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={buttonClass(variant, className)}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** A real button that sends the form it sits in. */
export function SubmitButton({
  children,
  variant = "dark",
  className = "",
}: SharedProps) {
  return (
    <button type="submit" className={buttonClass(variant, className)}>
      {children} <span aria-hidden="true">→</span>
    </button>
  );
}
