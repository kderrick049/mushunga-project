import { z } from "zod";
import { imageValue } from "./cms-schema";
export const childSchema = z
  .object({
    id: z.string().uuid().optional(),
    reference: z.string().regex(/^[0-9]{3,6}$/, "Use a unique reference of 3–6 digits."),
    first_name: z
      .string()
      .trim()
      .min(1)
      .max(80)
      .regex(/^[\p{L}][\p{L}’'-]*$/u, "Use a first name only, without initials or surnames."),
    image: imageValue,
    gender: z.enum(["female", "male", "unspecified"]),
    status: z.enum(["seeking", "sponsored"]),
    photo_consent: z.boolean(),
    published: z.boolean(),
  })
  .refine((v) => !v.published || v.photo_consent, {
    message: "Confirm guardian consent before publishing.",
    path: ["photo_consent"],
  });
export type ChildInput = z.infer<typeof childSchema>;
export const childListSchema = z.object({
  page: z.number().int().min(1).max(10000),
  status: z.enum(["all", "seeking", "sponsored"]),
  gender: z.enum(["all", "female", "male"]),
});
export type ChildFilters = z.infer<typeof childListSchema>;
export function normalizeChildFilters(
  page?: number,
  status?: string,
  gender?: string,
): ChildFilters {
  return {
    page: Math.max(1, Math.min(10000, Math.floor(page ?? 1))),
    status: status === "seeking" || status === "sponsored" ? status : "all",
    gender: gender === "female" || gender === "male" ? gender : "all",
  };
}
export const childStatusLabel = (status: string) =>
  status === "seeking" ? "Seeking Sponsor" : "Sponsored";

export function publicChildFilters(page?: number, status?: string, gender?: string): ChildFilters {
  return normalizeChildFilters(page, status ?? "seeking", gender);
}
