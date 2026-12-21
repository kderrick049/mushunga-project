import { describe, it, expect } from "vitest";
import {
  DEFAULT_THEME,
  EMPTY_LAYOUT,
  PAGES,
  customSectionSchema,
  readableOn,
  resolveLayout,
  themeCss,
  themeSchema,
  themeWarnings,
} from "@/lib/site-design";

const section = {
  id: "c-abc123def456",
  style: "text" as const,
  background: "cream" as const,
  kicker: "",
  heading: "Our volunteers",
  body: "Thank you.",
  image: "",
  imageAlt: "",
  photos: [],
  buttonLabel: "",
  buttonLink: "",
};
const ids = (page: "home", layout: typeof EMPTY_LAYOUT) =>
  resolveLayout(page, layout).map((i) => i.id);

describe("Page layout rules", () => {
  it("shows the original sections in their original order until someone changes them", () => {
    expect(ids("home", EMPTY_LAYOUT)).toEqual(PAGES.home.sections.map(([id]) => id));
    expect(resolveLayout("home", EMPTY_LAYOUT).every((i) => !i.hidden)).toBe(true);
  });
  it("keeps a saved order, hides what was hidden and places added sections where saved", () => {
    const result = resolveLayout("home", {
      order: [
        "news",
        section.id,
        "hero",
        "stats",
        "about",
        "programmes",
        "projects",
        "sponsor",
        "commitment",
        "give",
      ],
      hidden: ["stats"],
      custom: [section],
    });
    expect(result.slice(0, 3).map((i) => i.id)).toEqual(["news", section.id, "hero"]);
    expect(result.find((i) => i.id === "stats")?.hidden).toBe(true);
    expect(result.find((i) => i.id === section.id)?.label).toBe("Our volunteers");
  });
  it("never loses an original section and ignores unknown or repeated ones", () => {
    const result = ids("home", { order: ["give", "give", "gone"], hidden: [], custom: [] });
    expect([...result].sort()).toEqual(PAGES.home.sections.map(([id]) => id).sort());
  });
  it("only accepts button links to this website, secure addresses or email", () => {
    const ok = (buttonLink: string) =>
      customSectionSchema.safeParse({ ...section, buttonLink }).success;
    expect(ok("/donate")).toBe(true);
    expect(ok("https://donorbox.org/mushunga-project-donations")).toBe(true);
    expect(ok("mailto:support@mushungaproject.org")).toBe(true);
    expect(ok("javascript:alert(1)")).toBe(false);
    expect(ok("http://example.com")).toBe(false);
    expect(ok("//example.com")).toBe(false);
  });
});

describe("Design rules", () => {
  it("leaves the original design untouched until a colour or font is changed", () => {
    expect(themeCss(DEFAULT_THEME)).toBe("");
  });
  it("applies a changed main colour with readable words on top of it", () => {
    const css = themeCss({
      ...DEFAULT_THEME,
      colors: { ...DEFAULT_THEME.colors, primary: "#ffe08a" },
    });
    expect(css).toContain("--primary:#ffe08a");
    expect(css).toContain(`--primary-foreground:${readableOn("#ffe08a")}`);
    expect(readableOn("#ffe08a")).not.toBe(readableOn("#134225"));
  });
  it("accepts only plain six-digit colours", () => {
    const withColour = (background: string) =>
      themeSchema.safeParse({ ...DEFAULT_THEME, colors: { ...DEFAULT_THEME.colors, background } })
        .success;
    expect(withColour("#FBF5E8")).toBe(true);
    expect(withColour("red")).toBe(false);
    expect(withColour("#fff;} body{display:none")).toBe(false);
  });
  it("warns when text would be hard to read on the page background", () => {
    expect(themeWarnings(DEFAULT_THEME)).toEqual([]);
    const pale = { ...DEFAULT_THEME, colors: { ...DEFAULT_THEME.colors, text: "#f5eedd" } };
    expect(themeWarnings(pale).length).toBeGreaterThan(0);
  });
});
