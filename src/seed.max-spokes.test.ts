import { describe, expect, it } from "vitest";
import { isMaxSpokes, type ArtParams } from "./seed";

function base(spokes: number): ArtParams {
  return {
    seed: "0".repeat(64),
    hue: 0,
    rings: 4,
    spokes,
    saturation: 50,
    lightness: 50,
    twist: 0,
  };
}

describe("isMaxSpokes", () => {
  it("is true only at 16 spokes", () => {
    expect(isMaxSpokes(base(16))).toBe(true);
    expect(isMaxSpokes(base(15))).toBe(false);
    expect(isMaxSpokes(base(5))).toBe(false);
  });
});
