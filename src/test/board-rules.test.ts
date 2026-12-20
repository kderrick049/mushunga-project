import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { oldLinkTarget } from "@/lib/old-links";
import { CHARITY, DONORBOX_URL, SPONSORSHIP_PRICES } from "@/lib/site-info";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "test" ? [] : sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) ? [path] : [];
  });
}
const files = sourceFiles("src").map((path) => ({ path, text: readFileSync(path, "utf8") }));

describe("Old website links", () => {
  it.each([
    ["/sponsor-a-child", "/sponsor"],
    ["/donate-1", "/donate"],
    ["/donations", "/donate"],
    ["/about", "/mission"],
    ["/about-us", "/mission"],
    ["/blog", "/news"],
    ["/post/september-update-a-new-term", "/news"],
    ["/some-unknown-old-page", "/"],
  ])("sends %s to %s", (from, to) => {
    expect(oldLinkTarget(from)).toBe(to);
  });
});

describe("Board rules", () => {
  it("charges $35 a month for primary and kindergarten and $45 for secondary school", () => {
    expect(SPONSORSHIP_PRICES).toEqual([
      { level: "Primary & Kindergarten", monthlyUsd: 35 },
      { level: "Secondary school", monthlyUsd: 45 },
    ]);
  });

  it("gives through the main Donorbox campaign and shows the UK charity number", () => {
    expect(DONORBOX_URL).toBe("https://donorbox.org/mushunga-project-donations");
    expect(CHARITY.number).toBe("1215211");
  });

  it("loads no image from Wix", () => {
    expect(files.filter((f) => f.text.includes("wixstatic")).map((f) => f.path)).toEqual([]);
  });

  it("says 100% only in the Sponsor page text", () => {
    const pages = files.filter((f) => /src\/(routes|components)\/.*\.tsx$/.test(f.path));
    expect(pages.filter((f) => f.text.includes("100%")).map((f) => f.path)).toEqual([
      "src/routes/sponsor.tsx",
    ]);
  });

  it("shows no phone number", () => {
    expect(files.filter((f) => /tel:|\+\d{2}[\s\d]{7,}/.test(f.text)).map((f) => f.path)).toEqual(
      [],
    );
  });
});
