import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { exploreLinks, practiceLinks, type NavLink } from "@/data/navigation";
import { site } from "@/data/site";

const linkClass =
  "inline-block py-1 text-sm text-white underline-offset-4 hover:underline";

const socialLinks = [
  {
    name: "Instagram",
    href: site.instagram,
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <path d="M16.6 7.4h.01" />
      </>
    ),
  },
  {
    name: "Facebook",
    href: site.facebook,
    icon: <path d="M15.5 4.5H14a3 3 0 0 0-3 3V20M8 11.5h6.5" />,
  },
];

function FooterLinks({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="label font-sans text-mist">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-forest text-mist">
      <div className="container-page pt-14 pb-8 md:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo version="footer" />
            <p className="mt-6 max-w-64 text-sm">
              A welcoming space to move, breathe and reconnect in Nepal.
            </p>
            <ul className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href ?? "/contact"}
                    aria-label={
                      social.href
                        ? social.name
                        : `${social.name} (coming soon, opens the contact page)`
                    }
                    className="grid size-11 place-items-center rounded-full border border-sage text-white transition-colors hover:bg-forest-dark"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-5"
                    >
                      {social.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterLinks title="Explore" links={exploreLinks} />
          <FooterLinks title="The Practice" links={practiceLinks} />

          <div>
            <h2 className="label font-sans text-mist">Find the Studio</h2>
            <address className="mt-4 space-y-1 text-sm text-white not-italic">
              <p className="py-1">{site.address}</p>
              <p>
                {site.email ? (
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                ) : (
                  <span className="inline-block py-1">Studio email to be added</span>
                )}
              </p>
              <p>
                {site.phone ? (
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                    className={linkClass}
                  >
                    {site.phone}
                  </a>
                ) : (
                  <span className="inline-block py-1">Studio phone to be added</span>
                )}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 grid items-center gap-6 border-y border-white/20 py-8 lg:grid-cols-2">
          <div>
            <h2 className="label font-sans text-mist">Studio Letters</h2>
            <p className="mt-2 text-sm">
              Class updates, workshops and news from Nepal.
            </p>
          </div>
          <NewsletterForm onDark />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p>© {site.name}</p>
          <a href="#top" className={linkClass}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
