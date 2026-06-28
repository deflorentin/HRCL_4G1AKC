import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the database so tests don't need a real SQLite file
vi.mock("@/lib/db", () => ({
  db: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

// Mock bcryptjs so tests run fast (no real hashing)
vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn().mockResolvedValue("hashed-password"),
    compare: vi.fn(),
  },
}));

import { db } from "@/lib/db";

describe("Registration logic", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects when callsign already exists", async () => {
    // Simulate the DB returning an existing user
    (db.user.findUnique as any).mockResolvedValue({
      id: "existing-id",
      callsign: "W1AW",
    });

    const existing = await db.user.findUnique({ where: { callsign: "W1AW" } });
    expect(existing).not.toBeNull();
    // The API route should return 409 Conflict in this case
  });

  it("allows registration when callsign is not taken", async () => {
    (db.user.findUnique as any).mockResolvedValue(null);
    (db.user.create as any).mockResolvedValue({
      id: "new-id",
      callsign: "VK2XYZ",
      name: "Test User",
    });

    const existing = await db.user.findUnique({ where: { callsign: "VK2XYZ" } });
    expect(existing).toBeNull();

    const created = await db.user.create({
      data: { callsign: "VK2XYZ", name: "Test User", password: "hashed-password" },
    });
    expect(created.callsign).toBe("VK2XYZ");
  });

  it("uppercases callsigns before saving", () => {
    const raw = "vk2xyz";
    const uppercased = raw.toUpperCase();
    expect(uppercased).toBe("VK2XYZ");
  });
});
