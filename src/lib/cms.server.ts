import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
export function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`)
          headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}
export async function assertAdmin(client: SupabaseClient<Database>, userId: string) {
  const { data, error } = await client.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Administrator access required.");
}
// Photo files are not readable directly by visitors or signed-in accounts. Viewing links are
// created here on the server, only for photos named in content the caller was already allowed to read.
export async function photoResolver(_client: SupabaseClient<Database>, values: string[]) {
  const paths = [...new Set(values.filter((v) => v.startsWith("storage:")).map((v) => v.slice(8)))];
  if (!paths.length) return (v: string) => v;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.storage
    .from("website-photos")
    .createSignedUrls(paths, 3600);
  if (error) throw new Error("Photos could not be loaded.");
  const map = new Map((data ?? []).map((r) => [`storage:${r.path}`, r.signedUrl]));
  return (v: string) => map.get(v) ?? v;
}
