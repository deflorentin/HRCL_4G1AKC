import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// This single file handles ALL NextAuth routes:
// /api/auth/signin, /api/auth/signout, /api/auth/session, etc.
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
