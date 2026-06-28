import { describe, it, expect } from "vitest";
import { formatUTC, formatUTCDate, formatUTCTime } from "@/lib/formatUTC";

describe("formatUTC", () => {
  const testDate = new Date("2024-06-15T14:30:45.000Z");

  it("formats a Date object as a UTC timestamp string", () => {
    expect(formatUTC(testDate)).toBe("2024-06-15 14:30:45Z");
  });

  it("formats an ISO string as a UTC timestamp string", () => {
    expect(formatUTC("2024-06-15T14:30:45.000Z")).toBe("2024-06-15 14:30:45Z");
  });

  it("always ends with Z to indicate UTC", () => {
    expect(formatUTC(testDate)).toMatch(/Z$/);
  });
});

describe("formatUTCDate", () => {
  it("returns just the YYYY-MM-DD portion", () => {
    expect(formatUTCDate(new Date("2024-06-15T14:30:45.000Z"))).toBe("2024-06-15");
  });

  it("does not include time", () => {
    const result = formatUTCDate(new Date("2024-01-01T00:00:00.000Z"));
    expect(result).toBe("2024-01-01");
    expect(result).not.toContain(":");
  });
});

describe("formatUTCTime", () => {
  it("returns just the HH:MM:SSZ portion", () => {
    expect(formatUTCTime(new Date("2024-06-15T14:30:45.000Z"))).toBe("14:30:45Z");
  });

  it("zero-pads hours, minutes, seconds", () => {
    expect(formatUTCTime(new Date("2024-06-15T09:05:07.000Z"))).toBe("09:05:07Z");
  });

  it("ends with Z to indicate UTC", () => {
    expect(formatUTCTime(new Date("2024-06-15T14:30:45.000Z"))).toMatch(/Z$/);
  });
});
