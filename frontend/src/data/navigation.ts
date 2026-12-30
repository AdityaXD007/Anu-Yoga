export type NavLink = { label: string; href: string };

export const mainLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Pricing", href: "/pricing" },
  { label: "Classes", href: "/classes" },
  { label: "Teachers", href: "/teachers" },
  { label: "Studio Policy", href: "/studio-policy" },
];

/** Links inside the "More" menu. */
export const moreLinks: NavLink[] = [
  { label: "Benefits of Yoga", href: "/benefits" },
  { label: "Our Community", href: "/community" },
  { label: "Pay It Forward", href: "/pay-it-forward" },
  { label: "How to Book Classes", href: "/how-to-book" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Our Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export const exploreLinks: NavLink[] = [
  { label: "Schedule", href: "/schedule" },
  { label: "Pricing", href: "/pricing" },
  { label: "Teachers", href: "/teachers" },
  { label: "Our Community", href: "/community" },
  { label: "Contact Us", href: "/contact" },
];

export const practiceLinks: NavLink[] = [
  { label: "Classes", href: "/classes" },
  { label: "Virtual Yoga Classes", href: "/classes/virtual" },
  { label: "Private Yoga Classes", href: "/classes/private" },
  { label: "Vinyasa Yoga", href: "/classes/vinyasa" },
  { label: "Yin Yoga", href: "/classes/yin" },
];
