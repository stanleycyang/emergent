"use client";

import Link from "next/link";
import { categories } from "@/lib/design";
import { cn } from "@/lib/cn";
import { Zap } from "lucide-react";
import { useState } from "react";

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-[#1E1E2E]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-[#F8FAFC] text-lg tracking-tight">
            emergent
          </span>
        </Link>

        {/* Categories — desktop */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase().replace(/ /g, "-")}`}
              className="px-3 py-1.5 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E1E2E] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/submit"
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
              "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] text-white hover:opacity-90 hover:scale-[1.02]"
            )}
          >
            <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
            Submit
          </Link>
          <button
            className="md:hidden p-2 text-[#94A3B8] hover:text-[#F8FAFC]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <div className="w-4 h-0.5 bg-current mb-1" />
            <div className="w-4 h-0.5 bg-current mb-1" />
            <div className="w-4 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E1E2E] bg-[#0A0A0F] px-4 py-3 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase().replace(/ /g, "-")}`}
              className="px-3 py-1.5 rounded-md text-sm text-[#94A3B8] hover:text-[#F8FAFC] bg-[#111118] border border-[#1E1E2E]"
              onClick={() => setMobileOpen(false)}
            >
              {cat}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
