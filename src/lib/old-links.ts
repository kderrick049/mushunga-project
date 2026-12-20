// Addresses from the previous website, so links people saved or shared still work.
export type OldLinkTarget = "/" | "/sponsor" | "/donate" | "/mission" | "/news" | "/projects";

const exact: Record<string, OldLinkTarget> = {
  "/sponsor-a-child": "/sponsor",
  "/donate-1": "/donate",
  "/donations": "/donate",
  "/ways-to-give": "/donate",
  "/about": "/mission",
  "/about-us": "/mission",
  "/our-missions": "/mission",
  "/mission-vision-values": "/mission",
  "/our-projects": "/projects",
};

export function isOldNewsLink(pathname: string) {
  return /^\/(blog|post)(\/|$)/i.test(pathname);
}

export function oldLinkTarget(pathname: string): OldLinkTarget {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (isOldNewsLink(path)) return "/news";
  return exact[path] ?? "/";
}
