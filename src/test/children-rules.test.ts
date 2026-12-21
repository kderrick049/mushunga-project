import { describe, it, expect } from "vitest";
import { childSchema, normalizeChildFilters, publicChildFilters } from "@/lib/children-schema";
const child = {
  reference: "007",
  first_name: "Ritah",
  image: "",
  gender: "female",
  status: "seeking",
  photo_consent: true,
  published: true,
};
describe("Child sponsorship rules", () => {
  it("shows seeking children of both genders on the default sponsorship page", () => {
    expect(publicChildFilters()).toEqual({ page: 1, status: "seeking", gender: "all" });
    expect(publicChildFilters(1, "all", "all")).toEqual({ page: 1, status: "all", gender: "all" });
  });
  it("accepts only the confirmed sponsorship statuses", () => {
    expect(childSchema.safeParse(child).success).toBe(true);
    expect(childSchema.safeParse({ ...child, status: "sponsored" }).success).toBe(true);
    expect(childSchema.safeParse({ ...child, status: "partial" }).success).toBe(false);
  });
  it("requires first names without surname initials", () => {
    expect(childSchema.safeParse({ ...child, first_name: "Ritah N." }).success).toBe(false);
    expect(childSchema.safeParse({ ...child, first_name: "Ritah Namanya" }).success).toBe(false);
  });
  it("blocks publication without guardian consent but allows a hidden record", () => {
    expect(childSchema.safeParse({ ...child, photo_consent: false }).success).toBe(false);
    expect(
      childSchema.safeParse({ ...child, photo_consent: false, published: false }).success,
    ).toBe(true);
  });
  it("normalizes invalid pages and filters without widening data access", () => {
    expect(normalizeChildFilters(-2, "private", "unknown")).toEqual({
      page: 1,
      status: "all",
      gender: "all",
    });
    expect(normalizeChildFilters(2, "seeking", "female")).toEqual({
      page: 2,
      status: "seeking",
      gender: "female",
    });
  });
  it("rejects unsafe photo URLs", () => {
    expect(childSchema.safeParse({ ...child, image: "javascript:alert(1)" }).success).toBe(false);
  });
});
