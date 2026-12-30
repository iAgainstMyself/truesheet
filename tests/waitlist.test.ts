import { describe, expect, it } from "vitest";
import { normalizeEmail, validateSignup } from "../src/lib/waitlist";

describe("waitlist validation", () => {
  it("accepts a normal email and optional name", () => {
    expect(validateSignup("Maker@Example.com", "Ada")).toBeNull();
    expect(normalizeEmail(" Maker@Example.com ")).toBe("maker@example.com");
  });

  it("rejects empty or malformed emails", () => {
    expect(validateSignup("")).toMatch(/email/i);
    expect(validateSignup("not-an-email")).toMatch(/valid/i);
    expect(validateSignup("ok@example.com", "x".repeat(81))).toMatch(/80/);
  });
});
