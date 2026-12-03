import { describe, expect, it } from "vitest";
import { paramsFromSeed, sceneFromParams, shapeCount } from "./seed";

describe("shapeCount", () => {
  it("matches scene length for the locked sample seed", () => {
    // README locked scene: hue 128, 8 rings, 13 spokes
    const params = paramsFromSeed("80000000800000010000000c0000000000000000000000000000000000000000");
    expect(params.hue).toBe(128);
    expect(params.rings).toBe(8);
    expect(params.spokes).toBe(13);
    expect(shapeCount(params)).toBe(21);
    expect(sceneFromParams(params, 320)).toHaveLength(21);
  });
});
