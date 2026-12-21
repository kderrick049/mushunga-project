import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin } from "./cms.server";
import { layoutSchema, pageKeys, themeSchema, type PageKey } from "./site-design";

export const saveTheme = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(themeSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const result = await context.supabase
      .from("site_settings")
      .upsert({ key: "theme", value: data, updated_at: new Date().toISOString() });
    if (result.error) throw new Error("The design could not be saved.");
    return { ok: true };
  });
export const saveLayout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({ page: z.enum(pageKeys as [PageKey, ...PageKey[]]), layout: layoutSchema }),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const result = await context.supabase.from("site_settings").upsert({
      key: `layout:${data.page}`,
      value: data.layout,
      updated_at: new Date().toISOString(),
    });
    if (result.error) throw new Error("The page layout could not be saved.");
    return { ok: true };
  });
