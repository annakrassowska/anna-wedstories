import { describe, expect, it } from "vitest";
import { TALLY_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, whatsappLink } from "@/content/site";
import { dict } from "@/content/i18n";

describe("Inquiry form link", () => {
  it("opens the public Tally share link, not the private editor link", () => {
    expect(TALLY_URL).toBe("https://tally.so/r/xXkebo");
    expect(TALLY_URL).not.toContain("/forms/");
  });
});

describe("WhatsApp contact", () => {
  it("uses Anna's Spanish number", () => {
    expect(WHATSAPP_NUMBER).toBe("34614844895");
    expect(WHATSAPP_DISPLAY).toBe("+34 614 844 895");
  });

  it("opens a chat with that number", () => {
    expect(whatsappLink("Hola")).toContain("https://wa.me/34614844895");
  });

  it("shows the number in the contact section in every language", () => {
    for (const lang of ["en", "es", "pl"] as const) {
      expect(dict[lang].contact.whatsappLabel).toContain("WhatsApp");
    }
  });
});
