import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-22 border-b border-line bg-white">
      <div className="container-page flex h-full items-center justify-between gap-7">
        <Logo version="header" />
        <DesktopNav />
        <ButtonLink href="/book" size="header" className="max-lg:hidden">
          Book Now
        </ButtonLink>
        <MobileMenu />
      </div>
    </header>
  );
}
