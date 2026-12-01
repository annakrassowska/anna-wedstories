import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const llms = readFileSync("public/llms.txt", "utf8");

describe("llms.txt", () => {
  it("opens with the required H1 site name and a summary", () => {
    expect(llms.startsWith("# Anna WedStories\n")).toBe(true);
    expect(llms).toContain("> Wedding content creator in Málaga");
  });

  it("lists the real starting prices for every package", () => {
    expect(llms).toContain("2 hours, €195");
    expect(llms).toContain("4 hours, €290");
    expect(llms).toContain("up to 12 hours, €550");
    expect(llms).toContain("extra hour €50");
    expect(llms).toContain("wedding video (recording of the ceremony) €100");
  });

  it("points at the contact details used on the site", () => {
    expect(llms).toContain("https://tally.so/r/xXkebo");
    expect(llms).toContain("mailto:annawedstories@gmail.com");
    expect(llms).toContain("https://wa.me/34614844895");
    expect(llms).not.toContain("/forms/");
  });

  it("keeps admin, auth and privacy-policy surfaces out of the page list", () => {
    const pages = llms.slice(llms.indexOf("## Pages"), llms.indexOf("## Packages"));
    for (const banned of ["/admin", "/login", "/signup", "/dashboard", "/api/"]) {
      expect(pages).not.toContain(banned);
    }
    expect(llms).not.toContain("Lovable");
  });
});
