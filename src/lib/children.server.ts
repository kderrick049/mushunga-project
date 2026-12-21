import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { ChildFilters } from "./children-schema";
import { photoResolver } from "./cms.server";
export async function readChildren(
  client: SupabaseClient<Database>,
  filters: ChildFilters,
  admin: boolean,
) {
  const size = 12;
  const rows: Database["public"]["Tables"]["sponsorship_children"]["Row"][] = [];
  let count = 0,
    offset = (filters.page - 1) * size;
  while (rows.length < size) {
    let query = client.from("sponsorship_children").select("*", { count: "exact" });
    if (!admin) query = query.eq("published", true).eq("photo_consent", true);
    if (filters.status !== "all") query = query.eq("status", filters.status);
    if (filters.gender !== "all") query = query.eq("gender", filters.gender);
    const result = await query
      .order("status", { ascending: true })
      .order("reference")
      .range(offset, offset + size - rows.length - 1);
    if (result.error) throw new Error("The child directory could not be loaded. Please try again.");
    count = result.count ?? 0;
    if (!result.data.length) break;
    rows.push(...result.data);
    offset += result.data.length;
    if (offset >= count) break;
  }
  const resolve = admin
    ? (v: string) => v
    : await photoResolver(
        client,
        rows.map((r) => r.image),
      );
  return {
    children: rows.map((r) => ({ ...r, image: resolve(r.image) })),
    hasNext: offset < count,
  };
}
