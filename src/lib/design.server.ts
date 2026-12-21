import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  DEFAULT_THEME,
  EMPTY_LAYOUT,
  layoutSchema,
  pageKeys,
  themeSchema,
  type PageKey,
  type PageLayout,
} from "./site-design";

/** Saved colours, fonts and page layouts exactly as stored; anything missing or unreadable
 * falls back to the original design so a bad row can never break the public website. */
export async function readSettings(client: SupabaseClient<Database>) {
  const { data, error } = await client.from("site_settings").select("key,value").limit(40);
  if (error) throw new Error("Website design could not be loaded.");
  const rows = new Map((data ?? []).map((r) => [r.key, r.value]));
  const theme = themeSchema.safeParse(rows.get("theme"));
  const layouts = Object.fromEntries(
    pageKeys.map((page) => {
      const parsed = layoutSchema.safeParse(rows.get(`layout:${page}`));
      return [page, parsed.success ? parsed.data : EMPTY_LAYOUT];
    }),
  ) as Record<PageKey, PageLayout>;
  return { theme: theme.success ? theme.data : DEFAULT_THEME, layouts };
}
export const layoutPhotos = (layouts: Record<PageKey, PageLayout>) =>
  Object.values(layouts).flatMap((l) =>
    l.custom.flatMap((c) => [c.image, ...c.photos.map((p) => p.src)]),
  );
export const withPhotos = (
  layouts: Record<PageKey, PageLayout>,
  resolve: (value: string) => string,
) =>
  Object.fromEntries(
    Object.entries(layouts).map(([page, l]) => [
      page,
      {
        ...l,
        custom: l.custom.map((c) => ({
          ...c,
          image: resolve(c.image),
          photos: c.photos.map((p) => ({ ...p, src: resolve(p.src) })),
        })),
      },
    ]),
  ) as Record<PageKey, PageLayout>;
