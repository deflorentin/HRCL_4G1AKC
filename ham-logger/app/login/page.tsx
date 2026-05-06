"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/Input";

export default function LoginPage() {
  const router = useRouter();
  const [callsign, setCallsign] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // signIn() sends the credentials to our NextAuth handler in lib/auth.ts
    const result = await signIn("credentials", {
      callsign: callsign.toUpperCase(),
      password,
      redirect: false, // we handle redirect ourselves
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid callsign or password. Please try again.");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen bg-mil-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📡</div>
          <h1 className="text-2xl font-bold text-mil-100 tracking-wide">HAM LOGGER</h1>
          <p className="text-mil-400 text-sm mt-1">Amateur Radio Contact Log</p>
        </div>

        {/* Login card */}
        <div className="bg-mil-900 border border-mil-700 rounded-lg p-6 shadow-xl">
          <h2 className="text-mil-200 font-semibold mb-4 text-sm uppercase tracking-widest">
            Sign In
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Callsign"
              type="text"
              placeholder="W1AW"
              value={callsign}
              onChange={(e) => setCallsign(e.target.value.toUpperCase())}
              className="font-mono uppercase tracking-widest"
              required
              autoFocus
              hint="Your amateur radio callsign"
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <div className="bg-red-950 border border-red-800 rounded px-3 py-2 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-mil-600 hover:bg-mil-500 disabled:opacity-50 disabled:cursor-not-allowed
                         text-mil-100 font-semibold py-2 px-4 rounded transition-colors mt-2"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="text-center text-mil-500 text-sm mt-4">
            No account?{" "}
            <Link href="/register" className="text-mil-300 hover:text-mil-100 underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
