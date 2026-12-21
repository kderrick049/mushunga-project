import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  MAX_CODE_ATTEMPTS,
  canRequest,
  codeSchema,
  expiryFrom,
  hashCode,
  makeCode,
  requestState,
} from "./access-rules";
import { assertAdmin } from "./cms.server";
import { grantAdmin, isAdmin, latestRequest } from "./access.server";

export const getAccessStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    if (await isAdmin(context.supabase, context.userId)) return { state: "admin" as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const latest = await latestRequest(supabaseAdmin, context.userId);
    return { state: requestState(latest, new Date()) };
  });

export const requestAccess = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    if (await isAdmin(context.supabase, context.userId)) return { state: "admin" as const };
    const email = context.claims["email"];
    if (typeof email !== "string" || !email)
      throw new Error("Your account has no email address, so approval cannot be requested.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const now = new Date();
    const latest = await latestRequest(supabaseAdmin, context.userId);
    if (!canRequest(latest, now)) return { state: requestState(latest, now) };
    const id = crypto.randomUUID();
    const code = makeCode();
    const insert = await supabaseAdmin.from("admin_access_requests").insert({
      id,
      user_id: context.userId,
      email,
      code_hash: await hashCode(id, code),
      expires_at: expiryFrom(now),
    });
    if (insert.error) throw new Error("Your request could not be saved. Please try again.");
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "Approval needed: Mushunga Website Management access",
        text: [
          "Someone is asking for access to Mushunga Website Management.",
          "",
          `Account: ${email}`,
          `Approval code: ${code}`,
          "",
          "To approve, give this code to that person. It works once, only for their account, for 24 hours.",
          "To refuse, do nothing or decline the request in Website Management under Access.",
          "Never share this code with anyone you do not want managing the website.",
        ].join("\n"),
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `admin-access-${id}` },
    );
    console.log("owner notification", JSON.stringify({ sent: result.sent }));
    return { state: "pending" as const };
  });

export const redeemAccessCode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(codeSchema)
  .handler(async ({ context, data }) => {
    if (await isAdmin(context.supabase, context.userId))
      return { ok: true, state: "admin" as const, remaining: 0 };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const latest = await latestRequest(supabaseAdmin, context.userId);
    const state = requestState(latest, new Date());
    if (!latest || state !== "pending") return { ok: false, state, remaining: 0 };
    // Count the attempt before checking it, so parallel guesses cannot skip the limit.
    const attempts = latest.attempts + 1;
    const counted = await supabaseAdmin
      .from("admin_access_requests")
      .update({ attempts })
      .eq("id", latest.id)
      .eq("attempts", latest.attempts)
      .eq("status", "pending")
      .select("id");
    if (counted.error || !counted.data?.length)
      throw new Error("The code could not be checked. Please try again.");
    if ((await hashCode(latest.id, data.code)) !== latest.code_hash)
      return {
        ok: false,
        state: attempts >= MAX_CODE_ATTEMPTS ? ("locked" as const) : ("pending" as const),
        remaining: Math.max(0, MAX_CODE_ATTEMPTS - attempts),
      };
    await grantAdmin(supabaseAdmin, latest, null);
    return { ok: true, state: "admin" as const, remaining: 0 };
  });

export const listAccessRequests = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase
      .from("admin_access_requests")
      .select("id,email,created_at,expires_at")
      .eq("status", "pending")
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw new Error("Access requests could not be loaded.");
    return data ?? [];
  });

export const decideAccessRequest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid(), approve: z.boolean() }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const found = await supabaseAdmin
      .from("admin_access_requests")
      .select("id,user_id,status,expires_at")
      .eq("id", data.id)
      .maybeSingle();
    if (found.error) throw new Error("The request could not be loaded.");
    const request = found.data;
    if (!request || request.status !== "pending" || new Date(request.expires_at) <= new Date())
      throw new Error("This request is no longer waiting for a decision.");
    if (data.approve) {
      await grantAdmin(supabaseAdmin, request, context.userId);
    } else {
      const result = await supabaseAdmin
        .from("admin_access_requests")
        .update({
          status: "declined",
          decided_at: new Date().toISOString(),
          decided_by: context.userId,
        })
        .eq("id", request.id);
      if (result.error) throw new Error("The request could not be declined.");
    }
    return { ok: true };
  });
