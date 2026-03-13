"use client";

import { useState } from "react";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";

interface UpvoteButtonProps {
  count: number;
  toolSlug: string;
}

export function UpvoteButton({ count, toolSlug }: UpvoteButtonProps) {
  const [voted, setVoted] = useState(false);
  const [localCount, setLocalCount] = useState(count);

  function handleVote() {
    if (voted) {
      setVoted(false);
      setLocalCount((c) => c - 1);
    } else {
      setVoted(true);
      setLocalCount((c) => c + 1);
    }
    // TODO: persist via API
    void toolSlug;
  }

  return (
    <button
      onClick={handleVote}
      className={cn(
        "flex flex-col items-center justify-center w-12 h-14 rounded-lg border transition-all shrink-0",
        "hover:scale-105 active:scale-95",
        voted
          ? "bg-[#7C3AED]/20 border-[#7C3AED] text-[#A78BFA]"
          : "bg-[#111118] border-[#1E1E2E] text-[#94A3B8] hover:border-[#7C3AED]/50 hover:text-[#A78BFA]"
      )}
    >
      <ChevronUp className={cn("w-4 h-4", voted && "fill-[#A78BFA]")} strokeWidth={2.5} />
      <span className="text-xs font-medium mt-0.5">{localCount}</span>
    </button>
  );
}
