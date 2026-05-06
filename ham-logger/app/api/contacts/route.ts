import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/contacts — fetch all contacts for the logged-in user
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const contacts = await db.contact.findMany({
      where: { userId },
      orderBy: { loggedAt: "desc" }, // most recent first
    });

    return NextResponse.json(contacts);
  } catch (error) {
    console.error("GET /api/contacts error:", error);
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}

// POST /api/contacts — log a new contact
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const { name, callsign, gridLocator, country, signal, notes } = body;

    // Validate required fields
    if (!name || !callsign || !gridLocator || !country || !signal) {
      return NextResponse.json({ error: "All fields except notes are required" }, { status: 400 });
    }

    const contact = await db.contact.create({
      data: {
        name,
        callsign: callsign.toUpperCase(),
        gridLocator: gridLocator.toUpperCase(),
        country,
        signal,
        notes: notes || null,
        loggedAt: new Date(), // UTC by default in JavaScript/Prisma
        userId,
      },
    });

    return NextResponse.json(contact, { status: 201 });
  } catch (error) {
    console.error("POST /api/contacts error:", error);
    return NextResponse.json({ error: "Failed to save contact" }, { status: 500 });
  }
}
