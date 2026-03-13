"use client";

import { EmailCapture } from "./email-capture";

export function Hero() {
  return (
    <section className="relative min-h-[480px] flex items-center justify-center overflow-hidden pt-14">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 hero-gradient" />
      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_100%,transparent_60%,#0A0A0F_100%)]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1E1E2E] bg-[#111118]/80 backdrop-blur-sm text-xs text-[#94A3B8] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          New tools launching every day
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8FAFC] tracking-tight leading-[1.1] mb-4">
          Discover the best{" "}
          <span className="gradient-text">new AI tools</span>
          {", "}every day
        </h1>

        {/* Sub */}
        <p className="text-lg text-[#94A3B8] mb-8 max-w-xl mx-auto leading-relaxed">
          Join{" "}
          <span className="text-[#F8FAFC] font-medium">10,000+ founders</span>{" "}
          and builders tracking what&apos;s launching in AI. Daily digest
          delivered to your inbox.
        </p>

        {/* Email capture */}
        <EmailCapture />

        {/* Social proof */}
        <p className="text-xs text-[#94A3B8] mt-4">
          1,200+ AI tools indexed · No spam · Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}
