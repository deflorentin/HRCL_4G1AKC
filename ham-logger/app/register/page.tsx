"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/Input";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", callsign: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.callsign.trim()) e.callsign = "Callsign is required";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        callsign: form.callsign.toUpperCase(),
        password: form.password,
      }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/login?registered=1");
    } else {
      const data = await res.json();
      setServerError(data.error ?? "Registration failed. Please try again.");
    }
  }

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
    error: errors[key],
  });

  return (
    <div className="min-h-screen bg-mil-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📡</div>
          <h1 className="text-2xl font-bold text-mil-100 tracking-wide">HAM LOGGER</h1>
          <p className="text-mil-400 text-sm mt-1">Create your operator account</p>
        </div>

        <div className="bg-mil-900 border border-mil-700 rounded-lg p-6 shadow-xl">
          <h2 className="text-mil-200 font-semibold mb-4 text-sm uppercase tracking-widest">
            Register
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Smith"
              required
              {...field("name")}
            />

            <Input
              label="Callsign"
              type="text"
              placeholder="W1AW"
              className="font-mono uppercase tracking-widest"
              hint="Your licensed amateur radio callsign"
              required
              {...field("callsign")}
              onChange={(e) =>
                setForm((f) => ({ ...f, callsign: e.target.value.toUpperCase() }))
              }
            />

            <Input
              label="Password"
              type="password"
              placeholder="At least 8 characters"
              required
              {...field("password")}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Repeat password"
              required
              {...field("confirm")}
            />

            {serverError && (
              <div className="bg-red-950 border border-red-800 rounded px-3 py-2 text-red-400 text-sm">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-mil-600 hover:bg-mil-500 disabled:opacity-50 disabled:cursor-not-allowed
                         text-mil-100 font-semibold py-2 px-4 rounded transition-colors mt-2"
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-mil-500 text-sm mt-4">
            Already registered?{" "}
            <Link href="/login" className="text-mil-300 hover:text-mil-100 underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
