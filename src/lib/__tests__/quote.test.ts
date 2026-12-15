import { describe, expect, it } from "vitest";
import { calculateQuote, isValidPackageId, isValidUnitType } from "@/lib/quote";

describe("quote calculator", () => {
  it("calculates single split unit pricing cleanly", () => {
    const essential = calculateQuote({
      packageId: "essential",
      unitType: "split",
      units: 1,
    });
    expect(essential.total).toBe(79);
    expect(essential.discount).toBe(0);
    expect(essential.estimatedMinutes).toBe(45);
  });

  it("applies 10% multi-unit discount for 2+ units on per-unit packages", () => {
    const deep = calculateQuote({
      packageId: "deep-eco",
      unitType: "split",
      units: 2,
    });
    expect(deep.subtotal).toBe(238);
    expect(deep.discount).toBe(24);
    expect(deep.total).toBe(214);
  });

  it("adjusts pricing for window and cassette unit types", () => {
    const windowQuote = calculateQuote({
      packageId: "essential",
      unitType: "window",
      units: 1,
    });
    expect(windowQuote.total).toBe(69);

    const cassetteQuote = calculateQuote({
      packageId: "essential",
      unitType: "cassette",
      units: 1,
    });
    expect(cassetteQuote.total).toBe(109);
  });

  it("prices home-bundle base and extra units correctly", () => {
    const bundle3 = calculateQuote({
      packageId: "home-bundle",
      unitType: "split",
      units: 3,
    });
    expect(bundle3.total).toBe(269);

    const bundle4 = calculateQuote({
      packageId: "home-bundle",
      unitType: "split",
      units: 4,
    });
    expect(bundle4.total).toBe(354);
  });

  it("clamps unit counts between 1 and 12", () => {
    expect(
      calculateQuote({ packageId: "essential", unitType: "split", units: 0 })
        .units
    ).toBe(1);
    expect(
      calculateQuote({ packageId: "essential", unitType: "split", units: 99 })
        .units
    ).toBe(12);
  });

  it("validates package IDs and unit types", () => {
    expect(isValidPackageId("essential")).toBe(true);
    expect(isValidPackageId("unknown-plan")).toBe(false);
    expect(isValidUnitType("cassette")).toBe(true);
    expect(isValidUnitType("industrial")).toBe(false);
  });
});
