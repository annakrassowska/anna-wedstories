import { describe, expect, it } from "vitest";
import { dict, LANGS, type Dict } from "@/content/i18n";

type Item = Dict["packages"]["items"][number];
type AddOn = Dict["packages"]["addOns"]["items"][number];
type Fee = Dict["packages"]["travel"]["items"][number];

const num = (s: string) => Number(s.match(/\d+/)?.[0]);

describe.each(LANGS)("Packages page (%s)", (lang) => {
  const p = dict[lang].packages;
  const [mini, basic, complete] = p.items as [Item, Item, Item];
  const [extraHour, weddingVideo] = p.addOns.items as [AddOn, AddOn];
  const [nearby, marbella, other] = p.travel.items as [Fee, Fee, Fee];

  it("offers three packages: Mini, Basic and the complete-day one", () => {
    expect(p.items).toHaveLength(3);
    expect(mini.name).toBe("Mini");
    expect(basic.name).toBe("BASIC");
    expect(complete.name).toMatch(/complete/i);
  });

  it("charges €195 for Mini, €290 for Basic and €550 for the complete day, with no VAT note", () => {
    expect(num(mini.price)).toBe(195);
    expect(num(basic.price)).toBe(290);
    expect(num(complete.price)).toBe(550);
    for (const item of [mini, basic, complete]) {
      expect(item.price).not.toMatch(/IVA|VAT/);
    }
  });

  it("covers 2 hours with Mini, 4 with Basic and up to 12 with the complete day", () => {
    expect(num(mini.hours)).toBe(2);
    expect(num(basic.hours)).toBe(4);
    expect(num(complete.hours)).toBe(12);
  });

  it("delivers the Mini gallery in 12 hours and the others within 24", () => {
    expect(mini.included.join(" ")).toMatch(/12\s*(hours|horas|godzin)/i);
    expect(basic.included.join(" ")).toMatch(/24\s*(hours|horas|godzin)/i);
    expect(complete.included.join(" ")).toMatch(/24\s*(hours|horas|godzin)/i);
  });

  it("lists the coverage moments and the included deliverables", () => {
    expect(mini.coverage.length).toBeGreaterThan(0);
    expect(basic.coverage).toHaveLength(3);
    expect(complete.coverage).toHaveLength(6);
    expect(basic.coverage[0]).toMatch(/1\s*(hour|hora|godzin)/i);
    expect(basic.coverage.join(" ")).toMatch(/couple moments|momentos de los novios|chwile pary młodej/i);
    expect(basic.coverage.join(" ")).not.toMatch(/portrait|retrato|portret/i);
    expect(basic.included.some((f) => /^2\b.*reel/i.test(f))).toBe(true);
    expect(complete.included.some((f) => /^3\b.*reel/i.test(f))).toBe(true);
  });

  it("sells the extra hour at €50 and the ceremony video at €100", () => {
    expect(num(extraHour.price)).toBe(50);
    expect(num(weddingVideo.price)).toBe(100);
    expect(extraHour.price).not.toMatch(/IVA|VAT/);
    expect(weddingVideo.price).not.toMatch(/IVA|VAT/);
    expect(weddingVideo.name).toMatch(/wedding video|vídeo de boda|wideo ślubne/i);
    expect(weddingVideo.d).toMatch(/ceremony|ceremoni/i);
  });

  it("travels free within 15 km of Málaga and charges €50 in Marbella", () => {
    expect(nearby.place).toContain("15");
    expect(nearby.fee).toMatch(/free|gratis|bezpłatn/i);
    expect(marbella.place).toBe("Marbella");
    expect(num(marbella.fee)).toBe(50);
    expect(other.fee.length).toBeGreaterThan(0);
  });
});
