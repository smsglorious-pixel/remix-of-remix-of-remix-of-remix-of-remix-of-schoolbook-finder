import { describe, expect, it } from "vitest";
import { canRunBookFlight } from "../lib/book-flight";

const normal = { reducedMotion: false, saveData: false, effectiveType: "4g", deviceMemory: 4 };
describe("Original book animation safeguards", () => {
  it("shows the original animation on capable devices", () => expect(canRunBookFlight(normal)).toBe(true));
  it("does not download the scene when data saver is enabled", () => expect(canRunBookFlight({ ...normal, saveData: true })).toBe(false));
  it("keeps the shelf on 2G, slow-2G and 3G", () => {
    for (const effectiveType of ["2g", "slow-2g", "3g"]) expect(canRunBookFlight({ ...normal, effectiveType })).toBe(false);
  });
  it("keeps the shelf below 4GB memory", () => {
    for (const deviceMemory of [1, 2]) expect(canRunBookFlight({ ...normal, deviceMemory })).toBe(false);
  });
  it("supports capable devices and browsers without memory detection", () => {
    expect(canRunBookFlight(normal)).toBe(true);
    expect(canRunBookFlight({ ...normal, deviceMemory: null })).toBe(true);
  });
  it("respects reduced motion", () => expect(canRunBookFlight({ ...normal, reducedMotion: true })).toBe(false));
});