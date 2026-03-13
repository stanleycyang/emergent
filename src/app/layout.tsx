import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emergent — Discover the best new AI tools, every day",
  description:
    "The definitive directory for AI tools launching today. Join 10,000+ founders and builders tracking what's emerging in AI.",
  openGraph: {
    title: "Emergent — Discover the best new AI tools, every day",
    description:
      "The definitive directory for AI tools launching today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0A0A0F] text-[#F8FAFC]`}
      >
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
