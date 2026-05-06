import { PrismaClient } from "@prisma/client";

// This singleton pattern prevents "too many connections" errors during
// Next.js hot-reloads in development. In production it's just a normal client.
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
