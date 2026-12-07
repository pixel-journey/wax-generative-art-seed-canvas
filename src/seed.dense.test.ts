import { describe, expect, it } from "vitest";
import { isDenseScene, shapeCount } from "./seed";

describe("isDenseScene", () => {
  it("is false under 20 shapes and true at 20+", () => {
    const sparse = {
      seed: "0".repeat(64),
      hue: 0,
      rings: 4,
      spokes: 5,
      saturation: 50,
      lightness: 50,
      twist: 0,
    };
    const dense = { ...sparse, rings: 12, spokes: 8 };
    expect(shapeCount(sparse)).toBe(9);
    expect(isDenseScene(sparse)).toBe(false);
    expect(shapeCount(dense)).toBe(20);
    expect(isDenseScene(dense)).toBe(true);
  });
});
