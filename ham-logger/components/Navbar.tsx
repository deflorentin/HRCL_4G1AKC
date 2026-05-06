"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
        pathname === href
          ? "bg-mil-500 text-mil-50"
          : "text-mil-300 hover:text-mil-100 hover:bg-mil-800"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-mil-900 border-b border-mil-700 px-4 py-3">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Logo / title */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-mil-300 text-xl">📡</span>
          <span className="font-bold text-mil-100 tracking-wide text-sm uppercase">
            Ham Logger
          </span>
        </Link>

        {/* Nav links — only show when logged in */}
        {session && (
          <div className="flex items-center gap-1">
            {navLink("/dashboard", "Log")}
            {navLink("/search", "Search")}
          </div>
        )}

        {/* User info + logout */}
        {session ? (
          <div className="flex items-center gap-3">
            <span className="text-mil-300 text-sm font-mono">
              {(session.user as any)?.callsign ?? session.user?.name}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-xs px-3 py-1 rounded border border-mil-600 text-mil-400 hover:border-mil-400 hover:text-mil-200 transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="text-xs px-3 py-1 rounded bg-mil-600 text-mil-100 hover:bg-mil-500 transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
