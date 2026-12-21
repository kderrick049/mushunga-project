import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { childListSchema, childSchema } from "./children-schema";
import { assertAdmin, publicClient } from "./cms.server";
import { readChildren } from "./children.server";
export const getChildren = createServerFn({ method: "GET" })
  .inputValidator(childListSchema)
  .handler(({ data }) => readChildren(publicClient(), data, false));
export const getAdminChildren = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator(childListSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    return readChildren(context.supabase, data, true);
  });
export const saveChild = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(childSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...row } = data;
    const result = id
      ? await context.supabase
          .from("sponsorship_children")
          .update(row)
          .eq("id", id)
          .select("id")
          .single()
      : await context.supabase.from("sponsorship_children").insert(row).select("id").single();
    if (result.error)
      throw new Error(
        "Child could not be saved. Check the reference is unique and guardian consent is confirmed before publishing.",
      );
    return { id: result.data.id };
  });
