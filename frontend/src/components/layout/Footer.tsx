import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { exploreLinks, practiceLinks, type NavLink } from "@/data/navigation";
import { site } from "@/data/site";

const linkClass =
  "inline-flex h-8 items-center text-xs font-semibold text-white transition-colors duration-200 hover:text-seafoam";
const labelClass = "label-small font-sans text-seafoam";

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
    icon: (
      <path d="M17 3h-2.7a4.5 4.5 0 0 0-4.5 4.5v2.7H7v3.6h2.8V21h3.6v-7.2h2.7l.9-3.6h-3.6V7.5a.9.9 0 0 1 .9-.9H17Z" />
    ),
  },
];

function FooterLinks({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={labelClass}>{title}</h2>
      <ul className="mt-px">
        {links.map((link) => (
          <li key={link.href} className="flex">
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
    <footer className="on-dark bg-forest text-seafoam">
      <div className="container-page pt-[46px] pb-6">
        <div className="grid gap-x-8 gap-y-10 pb-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="pt-[3px]">
            <Logo version="footer" />
            <p className="mt-4.5 max-w-66 text-[0.8125rem] leading-5">
              A welcoming space to move, breathe and reconnect in Nepal.
            </p>
            <ul className="mt-3 flex gap-3.5">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href ?? "/contact"}
                    aria-label={
                      social.href
                        ? social.name
                        : `${social.name} (coming soon, opens the contact page)`
                    }
                    className="grid size-[41px] place-items-center rounded-full border border-line-dark transition-colors duration-200 hover:border-seafoam hover:bg-seafoam hover:text-forest"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4.5"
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
            <h2 className={labelClass}>Find the Studio</h2>
            <address className="mt-px text-xs text-white not-italic">
              <p className="flex min-h-8 items-center">{site.address}</p>
              <p className="flex h-8 items-center font-semibold">
                {site.email ? (
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                ) : (
                  "[Studio email]"
                )}
              </p>
              <p className="flex h-8 items-center font-semibold">
                {site.phone ? (
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                    className={linkClass}
                  >
                    {site.phone}
                  </a>
                ) : (
                  "[Studio phone]"
                )}
              </p>
            </address>
          </div>
        </div>

        <div className="grid items-center gap-x-8 gap-y-5 border-y border-line-dark py-5 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className={labelClass}>Studio Letters</h2>
            <p className="mt-0.5 text-xs text-white">
              Class updates, workshops and news from Nepal.
            </p>
          </div>
          <NewsletterForm onDark />
        </div>

        <div className="mt-7.5 flex items-center justify-between gap-4 text-xs">
          <p>© {site.name}</p>
          <a href="#top" className={`${linkClass} gap-1`}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
