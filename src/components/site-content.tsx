import { useSuspenseQuery } from "@tanstack/react-query";
import type { ComponentProps } from "react";
import { websiteQuery } from "@/lib/cms-query";
export function useWebsite() {
  return useSuspenseQuery(websiteQuery()).data;
}
export function SiteText({ original }: { original: string }) {
  const site = useWebsite();
  return <>{site.content.find((r) => r.key === original)?.value ?? original}</>;
}
export function ManagedImage({ src, ...props }: ComponentProps<"img">) {
  const site = useWebsite();
  const url = site.content.find((r) => r.key === src)?.value ?? src;
  return <img {...props} src={url} />;
}
