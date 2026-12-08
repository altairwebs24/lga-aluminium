import { describe, expect, it } from "vitest";

import { buildQuoteWhatsAppUrl } from "@/lib/quote-request";

describe("quote request handoff", () => {
  it("redirects to the business WhatsApp number with every completed field", () => {
    const url = new URL(
      buildQuoteWhatsAppUrl({
        name: "Taylor Example",
        phone: "072 555 0184",
        email: "taylor@example.com",
        service: "Sliding & folding doors",
        location: "Glen Austin, Midrand",
        projectDetails: "Replace two patio doors, opening is 2.4 metres wide.",
      }),
    );

    const message = url.searchParams.get("text") ?? "";
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/27693169087");
    expect(message).toContain("Name: Taylor Example");
    expect(message).toContain("Contact number: 072 555 0184");
    expect(message).toContain("Email: taylor@example.com");
    expect(message).toContain("Service: Sliding & folding doors");
    expect(message).toContain("Location: Glen Austin, Midrand");
    expect(message).toContain("Project details: Replace two patio doors, opening is 2.4 metres wide.");
  });
});