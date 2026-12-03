import { describe, expect, it } from "vitest";
import { adjacentSection, metrics } from "./content";

describe("requested telemetry", () => {
  it("uses 200+ car sensors", () => expect(metrics[0]).toMatchObject({ value: 200, suffix: "+" }));
  it("uses 0.001s simulator precision", () =>
    expect(metrics[1]).toMatchObject({ value: 0.001, suffix: "s", decimals: 3 }));
  it("uses 100% virtual track preparation", () =>
    expect(metrics[2]).toMatchObject({ value: 100, suffix: "%" }));
  it("uses 5G unsimulated force", () =>
    expect(metrics[3]).toMatchObject({ value: 5, suffix: "G" }));
});
describe("classroom navigation", () => {
  it("moves down one section", () => expect(adjacentSection(0, 1)).toBe(1));
  it("moves up one section", () => expect(adjacentSection(2, -1)).toBe(1));
  it("stays at the beginning", () => expect(adjacentSection(0, -1)).toBe(0));
  it("stays at the end", () => expect(adjacentSection(4, 1)).toBe(4));
});
