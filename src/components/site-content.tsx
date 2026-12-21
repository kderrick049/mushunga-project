import { useSuspenseQuery } from "@tanstack/react-query";
import type { ComponentProps, KeyboardEvent, MouseEvent } from "react";
import { websiteQuery } from "@/lib/cms-query";
import { EDITABLE_CLASS, EDITABLE_PHOTO_CLASS, useSiteEdit } from "@/components/site-edit";
export function useWebsite() {
  return useSuspenseQuery(websiteQuery()).data;
}
// In editing mode a click changes the words or photo instead of following a surrounding link.
function editHandlers(start: () => void) {
  return {
    onClick: (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      start();
    },
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      e.stopPropagation();
      start();
    },
  };
}
export function SiteText({ original }: { original: string }) {
  const site = useWebsite();
  const edit = useSiteEdit();
  const row = site.content.find((r) => r.key === original);
  const value = row?.value ?? original;
  if (!edit.editing || !row || row.kind !== "text") return <>{value}</>;
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={`Edit: ${value.trim().slice(0, 60)}`}
      className={EDITABLE_CLASS}
      {...editHandlers(() => edit.open({ key: row.key, kind: "text", value }))}
    >
      {value}
    </span>
  );
}
export function ManagedImage({ src, className, ...props }: ComponentProps<"img">) {
  const site = useWebsite();
  const edit = useSiteEdit();
  const row = site.content.find((r) => r.key === src);
  const url = row?.value ?? src;
  if (!edit.editing || !row || row.kind !== "image" || !url)
    return <img {...props} className={className} src={url} />;
  return (
    <img
      {...props}
      src={url}
      role="button"
      tabIndex={0}
      aria-label={`Change photo: ${props.alt ?? ""}`}
      className={`${className ?? ""} ${EDITABLE_PHOTO_CLASS}`}
      {...editHandlers(() => edit.open({ key: row.key, kind: "image", value: url }))}
    />
  );
}
