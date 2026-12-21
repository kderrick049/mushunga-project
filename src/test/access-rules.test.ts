import { describe, it, expect } from "vitest";
import {
  MAX_CODE_ATTEMPTS,
  canRequest,
  codeSchema,
  expiryFrom,
  hashCode,
  makeCode,
  requestState,
} from "@/lib/access-rules";
const now = new Date("2026-12-21T12:00:00Z");
const row = (over: Partial<Parameters<typeof requestState>[0] & object> = {}) => ({
  status: "pending",
  attempts: 0,
  created_at: "2026-12-21T10:00:00Z",
  expires_at: "2026-12-22T10:00:00Z",
  ...over,
});
describe("Website Management approval rules", () => {
  it("sends one request to the admin manager while a request is still live", () => {
    expect(canRequest(null, now)).toBe(true);
    expect(canRequest(row(), now)).toBe(false);
    expect(canRequest(row({ status: "declined" }), now)).toBe(false);
    expect(canRequest(row({ expires_at: "2026-12-21T11:00:00Z" }), now)).toBe(true);
  });
  it("closes a request after five wrong codes", () => {
    expect(requestState(row({ attempts: MAX_CODE_ATTEMPTS - 1 }), now)).toBe("pending");
    expect(requestState(row({ attempts: MAX_CODE_ATTEMPTS }), now)).toBe("locked");
    expect(canRequest(row({ attempts: MAX_CODE_ATTEMPTS }), now)).toBe(false);
  });
  it("keeps a code valid for 24 hours", () => {
    expect(expiryFrom(now)).toBe("2026-12-22T12:00:00.000Z");
  });
  it("accepts only 6-digit codes and ties each code to its own request", async () => {
    expect(makeCode()).toMatch(/^\d{6}$/);
    expect(codeSchema.safeParse({ code: "12345" }).success).toBe(false);
    expect(codeSchema.safeParse({ code: "12345a" }).success).toBe(false);
    expect(await hashCode("a", "123456")).toBe(await hashCode("a", "123456"));
    expect(await hashCode("a", "123456")).not.toBe(await hashCode("b", "123456"));
  });
});
