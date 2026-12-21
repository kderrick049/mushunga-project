import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
type Client = SupabaseClient<Database>;
export async function isAdmin(client: Client, userId: string) {
  const { data, error } = await client.rpc("has_role", { _user_id: userId, _role: "admin" });
  return !error && Boolean(data);
}
// Requests are read and written with the privileged client only after the caller is verified,
// because the person asking must never be able to read the stored code.
export async function latestRequest(admin: Client, userId: string) {
  const { data, error } = await admin
    .from("admin_access_requests")
    .select("id,user_id,email,code_hash,attempts,status,created_at,expires_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new Error("Your access request could not be checked. Please try again.");
  return data;
}
export async function grantAdmin(
  admin: Client,
  request: { id: string; user_id: string },
  decidedBy: string | null,
) {
  const role = await admin
    .from("user_roles")
    .upsert(
      { user_id: request.user_id, role: "admin" },
      { onConflict: "user_id,role", ignoreDuplicates: true },
    );
  if (role.error) throw new Error("Access could not be approved. Please try again.");
  const mark = await admin
    .from("admin_access_requests")
    .update({ status: "approved", decided_at: new Date().toISOString(), decided_by: decidedBy })
    .eq("id", request.id);
  if (mark.error) throw new Error("Access was approved, but the request could not be closed.");
}
