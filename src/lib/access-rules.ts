import { z } from "zod";
// Rules for asking the admin manager for Website Management access.
export const CODE_VALID_HOURS = 24;
export const MAX_CODE_ATTEMPTS = 5;
export const codeSchema = z.object({ code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code.") });
export type AccessRequestRow = {
  status: string;
  attempts: number;
  created_at: string;
  expires_at: string;
};
export type AccessState = "none" | "pending" | "locked" | "declined";
/** What the person asking sees for their most recent request. */
export function requestState(latest: AccessRequestRow | null, now: Date): AccessState {
  if (!latest) return "none";
  const live = new Date(latest.expires_at).getTime() > now.getTime();
  if (!live) return "none";
  if (latest.status === "declined") return "declined";
  if (latest.status !== "pending") return "none";
  return latest.attempts >= MAX_CODE_ATTEMPTS ? "locked" : "pending";
}
/** One request, and so one email to the admin manager, per account while a request is still live. */
export const canRequest = (latest: AccessRequestRow | null, now: Date) =>
  requestState(latest, now) === "none";
export function makeCode() {
  const value = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
  return String(value % 1_000_000).padStart(6, "0");
}
export async function hashCode(requestId: string, code: string) {
  const bytes = new TextEncoder().encode(`${requestId}:${code}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
export const expiryFrom = (now: Date) =>
  new Date(now.getTime() + CODE_VALID_HOURS * 3_600_000).toISOString();
