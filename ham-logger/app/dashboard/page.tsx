"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/Input";
import { formatUTC, formatUTCDate, formatUTCTime } from "@/lib/formatUTC";
import type { Contact, ContactFormData } from "@/types";

const SIGNAL_OPTIONS = [
  "59", "58", "57", "56", "55", // SSB voice reports
  "599", "598", "597",           // CW (morse) reports
  "5/9", "5/8", "5/7",           // alternative format
];

const EMPTY_FORM: ContactFormData = {
  name: "", callsign: "", gridLocator: "", country: "", signal: "59", notes: "",
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [serverError, setServerError] = useState("");
  const [utcNow, setUtcNow] = useState(new Date());

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  // Tick the UTC clock every second
  useEffect(() => {
    const timer = setInterval(() => setUtcNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Load contacts on mount
  useEffect(() => {
    if (status === "authenticated") loadContacts();
  }, [status]);

  async function loadContacts() {
    setFetchLoading(true);
    const res = await fetch("/api/contacts");
    if (res.ok) {
      const data = await res.json();
      setContacts(data);
    }
    setFetchLoading(false);
  }

  function validate(): boolean {
    const e: Partial<ContactFormData> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.callsign.trim()) e.callsign = "Required";
    if (!form.gridLocator.trim()) e.gridLocator = "Required";
    if (!form.country.trim()) e.country = "Required";
    if (!form.signal.trim()) e.signal = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setServerError("");
    setLoading(true);

    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, callsign: form.callsign.toUpperCase() }),
    });

    setLoading(false);

    if (res.ok) {
      setForm(EMPTY_FORM);
      loadContacts(); // refresh the log
    } else {
      const data = await res.json();
      setServerError(data.error ?? "Failed to save contact");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this contact log entry?")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    setContacts((c) => c.filter((x) => x.id !== id));
  }

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-mil-400" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* UTC Clock */}
      <div className="flex items-center justify-between">
        <h1 className="text-mil-100 text-xl font-bold tracking-wide">Contact Log</h1>
        <div className="bg-mil-900 border border-mil-700 rounded px-4 py-2 text-center">
          <div className="text-mil-500 text-xs uppercase tracking-widest">UTC Time</div>
          <div className="text-mil-200 font-mono text-lg tabular-nums">
            {formatUTCDate(utcNow)} <span className="text-mil-400">{formatUTCTime(utcNow)}</span>
          </div>
        </div>
      </div>

      {/* New Contact Form */}
      <div className="bg-mil-900 border border-mil-700 rounded-lg p-6">
        <h2 className="text-mil-300 text-sm font-semibold uppercase tracking-widest mb-4">
          Log New Contact (QSO)
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <Input
              label="Name"
              placeholder="John Smith"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              error={errors.name}
            />
            <Input
              label="Callsign"
              placeholder="VK2XYZ"
              className="font-mono uppercase tracking-widest"
              value={form.callsign}
              onChange={(e) => setForm((f) => ({ ...f, callsign: e.target.value.toUpperCase() }))}
              error={errors.callsign}
            />
            <Input
              label="Grid Locator"
              placeholder="QF56"
              className="font-mono uppercase"
              hint="Maidenhead grid square"
              value={form.gridLocator}
              onChange={(e) => setForm((f) => ({ ...f, gridLocator: e.target.value.toUpperCase() }))}
              error={errors.gridLocator}
            />
            <Input
              label="Country"
              placeholder="Australia"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
              error={errors.country}
            />

            {/* Signal report — dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-mil-200 text-sm font-medium">Signal (RST)</label>
              <select
                value={form.signal}
                onChange={(e) => setForm((f) => ({ ...f, signal: e.target.value }))}
                className="bg-mil-900 border border-mil-700 rounded px-3 py-2 text-mil-100 text-sm
                           outline-none focus:border-mil-400 focus:ring-1 focus:ring-mil-400 font-mono"
              >
                {SIGNAL_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
                <option value="custom">Custom…</option>
              </select>
            </div>

            <Input
              label="Notes"
              placeholder="Frequency, mode, antenna…"
              value={form.notes ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-mil-600 text-xs">
              Date/time will be logged automatically in UTC
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="px-4 py-2 text-sm rounded border border-mil-700 text-mil-400
                           hover:border-mil-500 hover:text-mil-200 transition-colors"
              >
                Clear
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 text-sm rounded bg-mil-600 hover:bg-mil-500 text-mil-100
                           font-semibold transition-colors disabled:opacity-50"
              >
                {loading ? "Logging…" : "Log Contact"}
              </button>
            </div>
          </div>

          {serverError && (
            <p className="text-red-500 text-sm mt-2">{serverError}</p>
          )}
        </form>
      </div>

      {/* Contact Log Table */}
      <div className="bg-mil-900 border border-mil-700 rounded-lg overflow-hidden">
        <div className="px-6 py-3 border-b border-mil-800 flex items-center justify-between">
          <h2 className="text-mil-300 text-sm font-semibold uppercase tracking-widest">
            Recent Contacts
          </h2>
          <span className="text-mil-600 text-xs">{contacts.length} logged</span>
        </div>

        {fetchLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-mil-500" />
          </div>
        ) : contacts.length === 0 ? (
          <div className="text-center py-12 text-mil-600">
            <p className="text-2xl mb-2">📻</p>
            <p>No contacts logged yet. Make your first QSO!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-mil-500 text-xs uppercase tracking-wider border-b border-mil-800">
                  <th className="px-4 py-2 text-left">UTC Date/Time</th>
                  <th className="px-4 py-2 text-left">Callsign</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Grid</th>
                  <th className="px-4 py-2 text-left">Country</th>
                  <th className="px-4 py-2 text-left">RST</th>
                  <th className="px-4 py-2 text-left">Notes</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c, i) => (
                  <tr
                    key={c.id}
                    className={`border-b border-mil-800 hover:bg-mil-800 transition-colors ${
                      i % 2 === 0 ? "" : "bg-mil-950"
                    }`}
                  >
                    <td className="px-4 py-2 font-mono text-mil-400 text-xs whitespace-nowrap">
                      {formatUTC(c.loggedAt)}
                    </td>
                    <td className="px-4 py-2 font-mono text-mil-200 font-bold tracking-widest">
                      {c.callsign}
                    </td>
                    <td className="px-4 py-2 text-mil-300">{c.name}</td>
                    <td className="px-4 py-2 font-mono text-mil-400">{c.gridLocator}</td>
                    <td className="px-4 py-2 text-mil-300">{c.country}</td>
                    <td className="px-4 py-2 font-mono text-mil-300">{c.signal}</td>
                    <td className="px-4 py-2 text-mil-500 text-xs max-w-xs truncate">
                      {c.notes ?? "—"}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="text-mil-700 hover:text-red-500 transition-colors text-xs"
                        title="Delete"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
