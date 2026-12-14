import { z } from "zod";
export const imageValue = z
  .string()
  .max(3000)
  .refine(
    (v) => v === "" || v.startsWith("storage:") || /^https:\/\//.test(v),
    "Use an HTTPS photo URL or an uploaded photo.",
  );
export const articleSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(250),
  summary: z.string().trim().max(2000),
  cover: imageValue,
  sections: z
    .array(
      z.object({ title: z.string().max(250), paragraphs: z.array(z.string().max(12000)).max(30) }),
    )
    .max(30),
  gallery: z.array(z.object({ src: imageValue, alt: z.string().max(500) })).max(40),
  published: z.boolean(),
});
export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(250),
  category: z.string().max(100),
  description: z.string().max(4000),
  image: imageValue,
  sort_order: z.number().int().min(0).max(10000),
  published: z.boolean(),
});
export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(4000),
  trap: z.string().max(200).default(""),
});
export const contentSchema = z
  .object({
    key: z.string().min(1).max(3000),
    value: z.string().max(12000),
    kind: z.enum(["text", "image"]),
  })
  .superRefine((v, c) => {
    if (v.kind === "image" && !imageValue.safeParse(v.value).success)
      c.addIssue({
        code: "custom",
        path: ["value"],
        message: "Use an HTTPS photo URL or an uploaded photo.",
      });
  });
export type ArticleInput = z.infer<typeof articleSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export const isAdminRole = (roles: string[]) => roles.includes("admin");
