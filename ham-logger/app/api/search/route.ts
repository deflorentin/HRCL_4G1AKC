import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/search?q=VK2XYZ&country=Australia&from=2024-01-01&to=2024-12-31
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { searchParams } = new URL(req.url);

    const q       = searchParams.get("q")?.trim();
    const country = searchParams.get("country")?.trim();
    const from    = searchParams.get("from");
    const to      = searchParams.get("to");

    // Build a Prisma "where" filter dynamically based on what was provided.
    // Only the fields the user filled in will be included in the query.
    const where: any = { userId };

    // Search callsign OR name with a case-insensitive "contains" match
    if (q) {
      where.OR = [
        { callsign: { contains: q.toUpperCase() } },
        { name:     { contains: q, mode: "insensitive" } },
      ];
    }

    if (country) {
      where.country = { contains: country, mode: "insensitive" };
    }

    // Date range filter — convert date strings to UTC Date objects
    if (from || to) {
      where.loggedAt = {};
      if (from) where.loggedAt.gte = new Date(`${from}T00:00:00Z`);
      if (to)   where.loggedAt.lte = new Date(`${to}T23:59:59Z`);
    }

    const contacts = await db.contact.findMany({
      where,
      orderBy: { loggedAt: "desc" },
      take: 200, // safety limit — don't return thousands of rows at once
    });

    return NextResponse.json(contacts);
  } catch (error) {
    console.error("GET /api/search error:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
