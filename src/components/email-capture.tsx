"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight, Loader2 } from "lucide-react";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // TODO: Wire to Resend/API
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex items-center justify-center gap-2 text-[#10B981] font-medium">
        <span className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center text-xs">✓</span>
        You&apos;re on the list. Watch your inbox.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        required
        className={cn(
          "flex-1 px-4 py-3 rounded-lg text-sm",
          "bg-[#111118] border border-[#1E1E2E] text-[#F8FAFC]",
          "placeholder:text-[#94A3B8] focus:outline-none focus:border-[#7C3AED]",
          "transition-colors"
        )}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium",
          "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] text-white",
          "hover:opacity-90 hover:scale-[1.02] transition-all",
          "disabled:opacity-50 disabled:scale-100"
        )}
      >
        {status === "loading" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Get daily digest <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
