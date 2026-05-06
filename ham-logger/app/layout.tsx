import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ham Radio Contact Logger",
  description: "Log your QSOs — amateur radio contact logger",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-mil-950 text-mil-100 min-h-screen`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
