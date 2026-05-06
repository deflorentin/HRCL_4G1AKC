import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create a demo operator account
  const hashedPassword = await bcrypt.hash("password123", 12);

  const user = await db.user.upsert({
    where: { callsign: "W1AW" },
    update: {},
    create: {
      callsign: "W1AW",
      name: "Demo Operator",
      password: hashedPassword,
    },
  });

  console.log(`✅ Created user: ${user.callsign}`);

  // Add a few sample contacts
  const sampleContacts = [
    { name: "John Smith",   callsign: "VK2XYZ", gridLocator: "QF56", country: "Australia",      signal: "59" },
    { name: "Hans Müller",  callsign: "DL1ABC", gridLocator: "JO31", country: "Germany",         signal: "57" },
    { name: "Yuki Tanaka",  callsign: "JA1XYZ", gridLocator: "PM95", country: "Japan",           signal: "599", notes: "CW contact, 14.050 MHz" },
    { name: "Marie Dupont", callsign: "F5ZZZ",  gridLocator: "JN03", country: "France",          signal: "58" },
    { name: "Bob Johnson",  callsign: "K1DEF",  gridLocator: "FN42", country: "United States",   signal: "59", notes: "40m SSB, strong signal" },
  ];

  for (const contact of sampleContacts) {
    await db.contact.create({
      data: { ...contact, userId: user.id },
    });
  }

  console.log(`✅ Created ${sampleContacts.length} sample contacts`);
  console.log("\n🎙️  Demo credentials:");
  console.log("   Callsign: W1AW");
  console.log("   Password: password123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
