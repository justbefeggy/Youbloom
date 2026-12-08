import { describe, it, expect } from "vitest";
import { validatePhone } from "../utils/validators";

describe("validatePhone", () => {
  it("returns an error for an empty value", () => {
    expect(validatePhone("")).toBe("Phone number is required");
  });

  it("returns an error when the country code is missing", () => {
    expect(validatePhone("0712345678")).toMatch(/country code/i);
  });

  it("returns an error for a number that is too short", () => {
    expect(validatePhone("+25471")).not.toBe("");
  });

  it("returns an empty string for a valid number", () => {
    expect(validatePhone("+254712345678")).toBe("");
  });
});