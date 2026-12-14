import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Internal website navigation", () => {
  it("does not send homepage links back to the old website", () => {
    const homepage = readFileSync("src/routes/index.tsx", "utf8");

    expect(homepage).not.toContain("https://www.mushungaproject.org");
    expect(homepage).not.toContain("https://mushungaproject.org");
  });

  it.each(["/mission", "/projects", "/sponsor", "/donate", "/news/four-years", "/news/september-update", "/news/june-update"])(
    "uses an internal destination for %s",
    (path) => {
      const homepage = readFileSync("src/routes/index.tsx", "utf8");
      expect(homepage).toContain(`"${path}"`);
    },
  );
});
