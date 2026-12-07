import { describe, expect, it } from "vitest";
import { circleCount, isMaxRings, type ArtParams } from "./seed";

describe("isMaxRings", () => {
  it("is true only at rings === 12", () => {
    const max: ArtParams = {
      seed: "0".repeat(64),
      hue: 0,
      rings: 12,
      spokes: 5,
      saturation: 50,
      lightness: 50,
      twist: 0,
    };
    const mid: ArtParams = { ...max, rings: 8 };
    expect(isMaxRings(max)).toBe(true);
    expect(circleCount(max)).toBe(12);
    expect(isMaxRings(mid)).toBe(false);
  });
});
