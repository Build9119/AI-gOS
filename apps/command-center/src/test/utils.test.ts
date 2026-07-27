import { describe, it, expect } from "vitest";
import { cn, formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });
  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });
  it("removes conflicting Tailwind classes", () => {
    expect(cn("px-4", "px-6")).toBe("px-6");
  });
  it("returns empty string for no args", () => {
    expect(cn()).toBe("");
  });
});

describe("formatCurrency", () => {
  it("formats USD", () => {
    expect(formatCurrency(1234.56)).toBe("$1,234.56");
  });
  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0");
  });
  it("formats large numbers", () => {
    expect(formatCurrency(1000000)).toBe("$1,000,000");
  });
});

describe("formatNumber", () => {
  it("formats with commas", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
  });
  it("formats zero", () => {
    expect(formatNumber(0)).toBe("0");
  });
});

describe("formatPercentage", () => {
  it("formats to one decimal", () => {
    expect(formatPercentage(87.345)).toBe("87.3%");
  });
  it("handles whole numbers", () => {
    expect(formatPercentage(100)).toBe("100.0%");
  });
});
