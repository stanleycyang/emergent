import Link from "next/link";
import { CategoryBadge } from "./category-badge";
import { UpvoteButton } from "./upvote-button";
import { Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface ToolRowProps {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  pricingTier: "free" | "freemium" | "paid";
  upvoteCount: number;
  status: "pending" | "approved" | "featured" | "boosted";
  launchedAt?: Date | null;
}

export function ToolRow({
  slug,
  name,
  tagline,
  category,
  pricingTier,
  upvoteCount,
  status,
  launchedAt,
}: ToolRowProps) {
  const isBoosted = status === "boosted";
  const isNew =
    launchedAt &&
    // Launch recency is relative to request time.
    // eslint-disable-next-line react-hooks/purity
    Date.now() - new Date(launchedAt).getTime() < 24 * 60 * 60 * 1000;

  const pricingColors = {
    free: "text-[#10B981]",
    freemium: "text-[#D97706]",
    paid: "text-[#94A3B8]",
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 py-3 px-4 rounded-lg border border-transparent hover:bg-[#111118] hover:border-[#1E1E2E] transition-all group cursor-default",
        isBoosted && "bg-[#111118] border-[#1E1E2E]"
      )}
    >
      {/* Logo placeholder */}
      <div className="w-9 h-9 rounded-lg bg-[#1E1E2E] flex items-center justify-center text-sm font-medium text-[#94A3B8] shrink-0">
        {name[0]}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={`/tools/${slug}`}
            className="font-medium text-[#F8FAFC] hover:text-[#A78BFA] transition-colors text-sm"
          >
            {name}
          </Link>
          {isBoosted && (
            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-[#7C3AED]/20 text-[#A78BFA] border border-[#7C3AED]/20">
              <Zap className="w-2.5 h-2.5" />
              Boosted
            </span>
          )}
          {isNew && (
            <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/20">
              New
            </span>
          )}
        </div>
        <p className="text-xs text-[#94A3B8] mt-0.5 truncate">{tagline}</p>
      </div>

      {/* Badges — desktop */}
      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <CategoryBadge category={category} />
        <span className={cn("text-xs font-medium", pricingColors[pricingTier])}>
          {pricingTier.charAt(0).toUpperCase() + pricingTier.slice(1)}
        </span>
      </div>

      {/* Upvote */}
      <div className="shrink-0">
        <UpvoteButton count={upvoteCount} toolSlug={slug} />
      </div>
    </div>
  );
}
