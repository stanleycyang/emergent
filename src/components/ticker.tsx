import { Flame } from "lucide-react";

interface TickerProps {
  items: string[];
}

export function Ticker({ items }: TickerProps) {
  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="border-y border-[#1E1E2E] bg-[#111118]/60 overflow-hidden py-2">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-4 text-xs font-medium text-[#A78BFA] shrink-0 border-r border-[#1E1E2E] pr-4">
          <Flame className="w-3.5 h-3.5" />
          Trending
        </div>
        <div className="overflow-hidden flex-1">
          <div className="ticker-track flex items-center gap-6 whitespace-nowrap">
            {doubled.map((item, i) => (
              <span key={i} className="text-xs text-[#94A3B8] shrink-0">
                {item}
                <span className="ml-6 text-[#1E1E2E]">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
