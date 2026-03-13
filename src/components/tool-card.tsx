import Link from "next/link";
import { CategoryBadge } from "./category-badge";
import { UpvoteButton } from "./upvote-button";
import { ExternalLink, Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface ToolCardProps {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  pricingTier: "free" | "freemium" | "paid";
  upvoteCount: number;
  status: "pending" | "approved" | "featured" | "boosted";
  websiteUrl?: string | null;
  logoUrl?: string | null;
}

const pricingLabel = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
};

const pricingStyle = {
  free: "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30",
  freemium: "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/30",
  paid: "bg-[#94A3B8]/10 text-[#94A3B8] border-[#94A3B8]/30",
};

export function ToolCard({
  slug,
  name,
  tagline,
  category,
  pricingTier,
  upvoteCount,
  status,
  websiteUrl,
  logoUrl,
}: ToolCardProps) {
  const isBoosted = status === "boosted";

  return (
    <div
      className={cn(
        "tool-card relative rounded-xl p-5 flex gap-4 group",
        isBoosted && "ring-1 ring-[#7C3AED]/30"
      )}
    >
      {/* Boosted badge */}
      {isBoosted && (
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#A78BFA] text-[10px] font-medium">
          <Zap className="w-2.5 h-2.5" />
          Featured
        </div>
      )}

      {/* Logo */}
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E1E2E] to-[#111118] border border-[#1E1E2E] flex items-center justify-center text-xl shrink-0 group-hover:border-[#7C3AED]/30 transition-colors">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt={name} className="w-8 h-8 rounded-lg" />
        ) : (
          name[0]
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/tools/${slug}`} className="hover:text-[#A78BFA] transition-colors">
            <h3 className="font-semibold text-[#F8FAFC] text-base leading-tight">
              {name}
            </h3>
          </Link>
        </div>
        <p className="text-sm text-[#94A3B8] mt-1 line-clamp-2 leading-relaxed">
          {tagline}
        </p>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <CategoryBadge category={category} />
          <span
            className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border",
              pricingStyle[pricingTier]
            )}
          >
            {pricingLabel[pricingTier]}
          </span>
          {websiteUrl && (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Upvote */}
      <div className="shrink-0">
        <UpvoteButton count={upvoteCount} toolSlug={slug} />
      </div>
    </div>
  );
}
