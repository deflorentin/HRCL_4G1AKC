import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { name, callsign, password } = await req.json();

    // Basic validation
    if (!name || !callsign || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }

    const upperCallsign = callsign.toUpperCase();

    // Check if callsign is already taken
    const existing = await db.user.findUnique({ where: { callsign: upperCallsign } });
    if (existing) {
      return NextResponse.json({ error: "That callsign is already registered" }, { status: 409 });
    }

    // Hash the password — bcrypt adds a random "salt" so identical passwords
    // produce different hashes. Never store plain-text passwords.
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await db.user.create({
      data: { name, callsign: upperCallsign, password: hashedPassword },
    });

    return NextResponse.json({ id: user.id, callsign: user.callsign }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
