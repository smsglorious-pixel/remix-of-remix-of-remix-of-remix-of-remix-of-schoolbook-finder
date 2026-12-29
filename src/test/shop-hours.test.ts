import { describe, expect, it } from "vitest";
import { kampalaDay } from "../lib/shop-hours";

describe("Shop day in Kampala", () => {
  it("highlights weekdays", () => expect(kampalaDay(new Date("2026-12-29T06:00:00Z"))).toBe("weekday"));
  it("uses Saturday after midnight in Kampala even when UTC is Friday", () => expect(kampalaDay(new Date("2026-12-25T22:00:00Z"))).toBe("Saturday"));
  it("highlights Sunday", () => expect(kampalaDay(new Date("2026-12-27T06:00:00Z"))).toBe("Sunday"));
});