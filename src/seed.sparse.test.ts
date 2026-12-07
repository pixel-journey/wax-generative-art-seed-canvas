import { describe, expect, it } from "vitest";
import { isDenseScene, isSparseScene, paramsFromSeed, shapeCount } from "./seed";

describe("isSparseScene", () => {
  it("is the complement of isDenseScene on the locked fixture", () => {
    const params = paramsFromSeed("0000008000000004000000080000000000000000000000000000000000000000");
    expect(shapeCount(params)).toBe(21);
    expect(isDenseScene(params)).toBe(true);
    expect(isSparseScene(params)).toBe(false);
    const sparse = { ...params, rings: 4, spokes: 5 };
    expect(shapeCount(sparse)).toBe(9);
    expect(isSparseScene(sparse)).toBe(true);
  });
});
