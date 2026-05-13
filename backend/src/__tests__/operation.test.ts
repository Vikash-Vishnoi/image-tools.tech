import { describe, expect, it } from "vitest";
import { parseOperation } from "../processing/operation.js";

describe("parseOperation", () => {
  it("normalizes format aliases and quality fractions", () => {
    expect(
      parseOperation({
        kind: "convert",
        to: "jpeg",
        quality: 0.82,
      })
    ).toEqual({
      kind: "format",
      outputFormat: "jpg",
      qualityPercent: 82,
      background: undefined,
    });
  });

  it("normalizes target KB for resize operations", () => {
    expect(
      parseOperation({
        kind: "resize",
        width: "413",
        height: "531",
        targetKb: "200",
      })
    ).toMatchObject({
      kind: "resize",
      width: 413,
      height: 531,
      targetBytes: 204800,
      fit: "fill",
    });
  });
});
