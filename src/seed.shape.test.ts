import { describe, expect, it } from "vitest";
import { circleCount, lineCount, paramsFromSeed, sceneFromParams, shapeCount } from "./seed";

const HASH_A = "a11ce000c0ffee00a11ce000c0ffee00a11ce000c0ffee00a11ce000c0ffee00";

describe("shapeCount", () => {
  it("matches scene length for the locked sample seed", () => {
    const params = paramsFromSeed(HASH_A);
    expect(params).toMatchObject({ hue: 128, rings: 8, spokes: 13 });
    expect(shapeCount(params)).toBe(21);
    expect(circleCount(params)).toBe(8);
    expect(lineCount(params)).toBe(13);
    expect(sceneFromParams(params, 320)).toHaveLength(21);
  });
});
