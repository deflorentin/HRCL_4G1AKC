import { Navbar } from "@/components/Navbar";

// All pages inside (app) share this layout — they get the navbar automatically
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mil-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 py-8">
        {children}
      </main>
    </div>
  );
}
