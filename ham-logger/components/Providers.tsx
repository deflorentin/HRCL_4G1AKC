"use client";

// This wraps the whole app so every page can access the login session.
// It's a Client Component because session state lives in the browser.
import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
