/** True when a menu link points to the current page or to a page above it. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Tells screen readers "current page", or "current" for a page above it. */
export function ariaCurrent(pathname: string, href: string) {
  if (pathname === href) return "page";
  return isActivePath(pathname, href) ? "true" : undefined;
}
