import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { ToolCard } from "@/components/tool-card";
import { ToolRow } from "@/components/tool-row";
import { seedTools } from "@/db/seed-data";
import { CategoryBadge } from "@/components/category-badge";
import { categories } from "@/lib/design";
import Link from "next/link";
import { TrendingUp, Zap } from "lucide-react";

const tickerItems = seedTools.slice(0, 8).map((t) => t.name);

// Featured (boosted/featured status)
const featured = seedTools.filter(
  (t) => t.status === "boosted" || t.status === "featured"
).slice(0, 3);

// Rest of tools (chronological feed)
const feedTools = seedTools.filter(
  (t) => t.status === "approved"
);

// Top upvoted this week (sidebar)
const topThisWeek = [...seedTools]
  .sort((a, b) => b.upvoteCount - a.upvoteCount)
  .slice(0, 5);

// Simulate grouped by date
const today = new Date();
const yesterday = new Date(Date.now() - 86400000);

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker items={tickerItems} />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main feed */}
          <div className="flex-1 min-w-0">
            {/* Today's featured cards */}
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-[#A78BFA]" />
              <h2 className="font-semibold text-[#F8FAFC]">Launching Today</h2>
              <span className="ml-auto text-xs text-[#94A3B8]">
                {formatDate(today)}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
              {featured.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  slug={tool.slug}
                  name={tool.name}
                  tagline={tool.tagline}
                  category={tool.category}
                  pricingTier={tool.pricingTier}
                  upvoteCount={tool.upvoteCount}
                  status={tool.status}
                  websiteUrl={tool.websiteUrl}
                  logoUrl={tool.logoUrl}
                />
              ))}
            </div>

            {/* Chronological feed */}
            <div>
              {/* Today */}
              <div className="date-divider">
                {formatDate(today)}
              </div>
              <div className="space-y-1">
                {feedTools.slice(0, 5).map((tool) => (
                  <ToolRow
                    key={tool.slug}
                    slug={tool.slug}
                    name={tool.name}
                    tagline={tool.tagline}
                    category={tool.category}
                    pricingTier={tool.pricingTier}
                    upvoteCount={tool.upvoteCount}
                    status={tool.status}
                  />
                ))}
              </div>

              {/* Yesterday */}
              <div className="date-divider mt-8">
                {formatDate(yesterday)}
              </div>
              <div className="space-y-1">
                {feedTools.slice(5).map((tool) => (
                  <ToolRow
                    key={tool.slug}
                    slug={tool.slug}
                    name={tool.name}
                    tagline={tool.tagline}
                    category={tool.category}
                    pricingTier={tool.pricingTier}
                    upvoteCount={tool.upvoteCount}
                    status={tool.status}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-64 shrink-0 space-y-6">
            {/* Top this week */}
            <div className="rounded-xl bg-[#111118] border border-[#1E1E2E] p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-[#A78BFA]" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  Top This Week
                </h3>
              </div>
              <div className="space-y-3">
                {topThisWeek.map((tool, i) => (
                  <div key={tool.slug} className="flex items-start gap-2.5">
                    <span className="text-xs text-[#94A3B8] font-mono w-4 shrink-0 mt-0.5">
                      {i + 1}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="text-sm font-medium text-[#F8FAFC] hover:text-[#A78BFA] transition-colors block truncate"
                      >
                        {tool.name}
                      </Link>
                      <span className="text-xs text-[#94A3B8]">
                        {tool.upvoteCount} upvotes
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="rounded-xl bg-[#111118] border border-[#1E1E2E] p-4">
              <h3 className="text-sm font-semibold text-[#F8FAFC] mb-3">
                Browse Categories
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/category/${cat.toLowerCase().replace(/ /g, "-")}`}
                  >
                    <CategoryBadge category={cat} className="cursor-pointer hover:opacity-80 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Advertise CTA */}
            <div className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-[#A78BFA]" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  Boost your launch
                </h3>
              </div>
              <p className="text-xs text-[#94A3B8] mb-3 leading-relaxed">
                Get featured on the homepage and in our daily newsletter.
                Starting at $79/week.
              </p>
              <Link
                href="/advertise"
                className="inline-flex w-full items-center justify-center px-3 py-2 rounded-lg text-xs font-medium bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] text-white hover:opacity-90 transition-opacity"
              >
                See pricing →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#1E1E2E] mt-16 py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-medium text-[#F8FAFC]">emergent</span>
            <span>· Discover the AI tools launching today</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/submit" className="hover:text-[#F8FAFC] transition-colors">Submit</Link>
            <Link href="/advertise" className="hover:text-[#F8FAFC] transition-colors">Advertise</Link>
            <Link href="/newsletter" className="hover:text-[#F8FAFC] transition-colors">Newsletter</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
