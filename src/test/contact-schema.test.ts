import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

describe("contact form rules", () => {
  const good = { name: "Asha", email: "asha@example.com", message: "Hello" };

  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(good).success).toBe(true);
  });

  it("rejects an enquiry without a valid email", () => {
    expect(contactSchema.safeParse({ ...good, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an empty message", () => {
    expect(contactSchema.safeParse({ ...good, message: "   " }).success).toBe(false);
  });
});
