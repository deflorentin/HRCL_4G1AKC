"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/Input";
import { formatUTC } from "@/lib/formatUTC";
import { Navbar } from "@/components/Navbar";
import type { Contact } from "@/types";

export default function SearchPage() {
  const { status } = useSession();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [results, setResults] = useState<Contact[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSearched(false);

    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (country) params.set("country", country);
    if (from) params.set("from", from);
    if (to) params.set("to", to);

    const res = await fetch(`/api/search?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setResults(data);
    }
    setLoading(false);
    setSearched(true);
  }

  function handleClear() {
    setQuery(""); setCountry(""); setFrom(""); setTo("");
    setResults([]); setSearched(false);
  }

  return (
    <div className="min-h-screen bg-mil-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 py-8 flex flex-col gap-8">
        <h1 className="text-mil-100 text-xl font-bold tracking-wide">Search Contacts</h1>

        {/* Search form */}
        <div className="bg-mil-900 border border-mil-700 rounded-lg p-6">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <Input
                label="Callsign or Name"
                placeholder="VK2XYZ or John…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="font-mono"
              />
              <Input
                label="Country"
                placeholder="Australia"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
              <Input
                label="From Date (UTC)"
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
              <Input
                label="To Date (UTC)"
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={handleClear}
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
                {loading ? "Searching…" : "Search"}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {searched && (
          <div className="bg-mil-900 border border-mil-700 rounded-lg overflow-hidden">
            <div className="px-6 py-3 border-b border-mil-800 flex items-center justify-between">
              <h2 className="text-mil-300 text-sm font-semibold uppercase tracking-widest">
                Results
              </h2>
              <span className="text-mil-600 text-xs">{results.length} found</span>
            </div>

            {results.length === 0 ? (
              <div className="text-center py-12 text-mil-600">
                <p className="text-2xl mb-2">🔍</p>
                <p>No contacts matched your search.</p>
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
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((c, i) => (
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
