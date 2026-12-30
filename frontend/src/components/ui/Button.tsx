import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const variants = {
  dark: "bg-forest text-white hover:bg-forest-dark",
  // On dark green sections the filled button needs a border to stay visible.
  light:
    "border border-forest bg-cream text-forest hover:bg-forest hover:text-white in-[.on-dark]:hover:border-white",
  sage: "bg-sage text-forest hover:bg-seafoam",
};

const sizes = {
  normal: "min-h-11 px-4 text-xs",
  /** The Book Now button in the desktop header: 130 x 49px. */
  header: "h-[49px] w-[130px] text-sm",
};

type SharedProps = {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

function buttonClass({
  variant = "dark",
  size = "normal",
  className = "",
}: Omit<SharedProps, "children">) {
  return `group inline-flex items-center justify-center gap-3 rounded-card font-semibold whitespace-nowrap transition-colors duration-200 ${sizes[size]} ${variants[variant]} ${className}`;
}

/** A link that looks like a button: use it to go to another page. */
export function ButtonLink({
  href,
  children,
  onClick,
  ...style
}: SharedProps & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={buttonClass(style)}>
      {children} <Arrow />
    </Link>
  );
}

/** A real button that sends the form it sits in. */
export function SubmitButton({ children, ...style }: SharedProps) {
  return (
    <button type="submit" className={buttonClass(style)}>
      {children} <Arrow />
    </button>
  );
}
