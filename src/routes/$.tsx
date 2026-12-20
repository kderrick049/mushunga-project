import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isOldNewsLink, oldLinkTarget } from "@/lib/old-links";

// Catches every address no page claims: old-site links move permanently to their new page,
// and anything else goes home. Missing files and API paths still answer "not found".
export const Route = createFileRoute("/$")({
  beforeLoad: ({ location }) => {
    const path = location.pathname;
    const looksLikeFile = /\.[a-z0-9]{2,5}$/i.test(path) || path.startsWith("/api/");
    if (looksLikeFile && !isOldNewsLink(path)) throw notFound();
    throw redirect({ to: oldLinkTarget(path), statusCode: 301 });
  },
});
