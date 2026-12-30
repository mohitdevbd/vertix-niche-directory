import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "VertixHub | Curated Vertical AI Tools, Fractional Exec Jobs & Micro-Tools",
  description:
    "Discover human-vetted vertical AI tools, fractional executive roles, senior care ops jobs, and free interactive ROI calculators.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-zinc-50 text-zinc-900">{children}</body>
    </html>
  );
}
