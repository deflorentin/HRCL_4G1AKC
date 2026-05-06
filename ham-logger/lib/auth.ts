import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

// NextAuth configuration — we use "Credentials" provider so users
// log in with callsign + password instead of Google/GitHub etc.
export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt", // store session in a cookie, no DB session table needed
  },
  pages: {
    signIn: "/login",       // redirect here when not logged in
    newUser: "/register",
  },
  providers: [
    CredentialsProvider({
      name: "Callsign",
      credentials: {
        callsign: { label: "Callsign", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.callsign || !credentials?.password) return null;

        const user = await db.user.findUnique({
          where: { callsign: credentials.callsign.toUpperCase() },
        });

        if (!user) return null;

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!passwordMatch) return null;

        return { id: user.id, name: user.name, email: user.callsign };
      },
    }),
  ],
  callbacks: {
    // Attach the user's DB id and callsign to the JWT token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.callsign = user.email; // we store callsign in the email field
      }
      return token;
    },
    // Expose id and callsign to the client session
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).callsign = token.callsign;
      }
      return session;
    },
  },
};
