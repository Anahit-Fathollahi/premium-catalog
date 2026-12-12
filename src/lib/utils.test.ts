import { describe, expect, it } from "vitest";
import { discountedPrice, formatPrice, slugLabel } from "@/lib/utils";

describe("catalog utilities", () => {
  it("formats prices as USD", () => {
    expect(formatPrice(12)).toBe("$12.00");
  });

  it("converts category slugs to labels", () => {
    expect(slugLabel("home-decoration")).toBe("Home Decoration");
  });

  it("calculates discounted prices", () => {
    expect(discountedPrice(100, 20)).toBe(80);
  });
});
