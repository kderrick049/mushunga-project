import { describe, it, expect } from "vitest";
import {
  articleSchema,
  projectSchema,
  enquirySchema,
  contentSchema,
  isAdminRole,
} from "@/lib/cms-schema";
describe("Website management rules", () => {
  it("only grants management access for the admin role", () => {
    expect(isAdminRole(["admin"])).toBe(true);
    expect(isAdminRole(["user"])).toBe(false);
    expect(isAdminRole([])).toBe(false);
  });
  it("requires a safe unique-style story address", () => {
    const story = {
      slug: "a-new-term",
      title: "A new term",
      summary: "",
      cover: "",
      sections: [],
      gallery: [],
      published: false,
    };
    expect(articleSchema.safeParse(story).success).toBe(true);
    expect(articleSchema.safeParse({ ...story, slug: "../private" }).success).toBe(false);
  });
  it("accepts unpublished projects and requires a title", () => {
    const p = {
      title: "School",
      category: "",
      description: "",
      image: "",
      sort_order: 0,
      published: false,
    };
    expect(projectSchema.safeParse(p).success).toBe(true);
    expect(projectSchema.safeParse({ ...p, title: " " }).success).toBe(false);
  });
  it("requires an email and a meaningful sponsorship enquiry", () => {
    const e = {
      name: "Visitor",
      email: "visitor@example.com",
      message: "I would like to learn about sponsorship.",
    };
    expect(enquirySchema.safeParse(e).success).toBe(true);
    expect(enquirySchema.safeParse({ ...e, email: "invalid" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...e, message: "Hi" }).success).toBe(false);
  });
  it("rejects unsafe photo addresses", () => {
    expect(
      contentSchema.safeParse({ key: "cover", kind: "image", value: "javascript:alert(1)" })
        .success,
    ).toBe(false);
    expect(
      contentSchema.safeParse({ key: "cover", kind: "image", value: "storage:photo.jpg" }).success,
    ).toBe(true);
  });
});

import { slugFromTitle } from "@/components/admin-editors";
import { articleSchema as storySchema } from "@/lib/cms-schema";
describe("Adding news from the News page", () => {
  it("builds a valid story address from the title", () => {
    const slug = slugFromTitle("  December Update: School’s 5th Year! ");
    expect(slug).toBe("december-update-school-s-5th-year");
    expect(storySchema.shape.slug.safeParse(slug).success).toBe(true);
  });
});
