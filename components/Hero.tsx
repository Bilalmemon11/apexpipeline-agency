"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Calendar, ShieldCheck, Zap, Building2, Users } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00E5FF]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#0070F3]/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/[0.06] backdrop-blur-md mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF]"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00E5FF]">
              UAE B2B Pipeline Infrastructure
            </span>
          </div>

          {/* H1 Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.12]">
            Guaranteed Decision-Maker Meetings for{" "}
            <span className="bg-gradient-to-r from-[#00E5FF] via-cyan-200 to-[#0070F3] bg-clip-text text-transparent">
              UAE Business Setup
            </span>{" "}
            & Corporate Consultancies.
          </h1>

          {/* Sub-headline */}
          <p className="mt-6 text-lg sm:text-xl text-[#94A3B8] max-w-3xl leading-relaxed">
            We place <strong className="text-white font-semibold">3 to 5 vetted international founders</strong> and
            corporate clients onto your calendar every week. Zero upfront retainers—you only pay for confirmed,
            qualified show-ups.
          </p>

          {/* CTA Group */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#00E5FF] px-8 py-4 text-base font-bold text-[#0A1128] transition-all duration-300 hover:shadow-cyan-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Claim Your Guaranteed Calendar Slot</span>
              <ArrowRight className="w-5 h-5 text-[#0A1128]" />
            </a>

            <a
              href="#criteria"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0F172A]/80 hover:bg-[#131F37] px-6 py-4 text-base font-medium text-[#F8FAFC] transition-all hover:border-[#00E5FF]/40"
            >
              <span>View Qualification Criteria</span>
            </a>
          </div>

          {/* Interactive Live Pipeline Metric Teaser */}
          <div className="mt-12 w-full max-w-3xl rounded-2xl border border-white/10 bg-[#0F172A]/90 backdrop-blur-xl p-5 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center text-[#00E5FF]">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-[#94A3B8]">Target Allocation This Week</div>
                  <div className="text-sm font-semibold text-white">3-5 Verified C-Level Calls / Client</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                UK, EU & GCC Expansion Inflow
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-left">
              <div className="bg-[#131F37]/80 rounded-xl p-3 border border-white/5">
                <div className="text-[11px] text-[#94A3B8] uppercase tracking-wider font-semibold">Average Deal Size</div>
                <div className="text-lg font-bold text-white mt-0.5">AED 45,000 - 180,000</div>
                <div className="text-[11px] text-[#00E5FF] mt-1">Freezone / Mainline / Fit-out</div>
              </div>
              <div className="bg-[#131F37]/80 rounded-xl p-3 border border-white/5">
                <div className="text-[11px] text-[#94A3B8] uppercase tracking-wider font-semibold">Verification Pass Rate</div>
                <div className="text-lg font-bold text-white mt-0.5">14.8% Vetted</div>
                <div className="text-[11px] text-[#00E5FF] mt-1">Filtered out 85%+ unqualified</div>
              </div>
              <div className="bg-[#131F37]/80 rounded-xl p-3 border border-white/5">
                <div className="text-[11px] text-[#94A3B8] uppercase tracking-wider font-semibold">Your Financial Risk</div>
                <div className="text-lg font-bold text-white mt-0.5">AED 0 Retainer</div>
                <div className="text-[11px] text-emerald-400 mt-1">Pure Pay-Per-Qualified-Show</div>
              </div>
            </div>
          </div>

          {/* Social Proof Strip */}
          <div className="mt-14 w-full pt-8 border-t border-white/[0.08]">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#94A3B8] mb-6">
              Engineered specifically for UAE Corporate Service Providers, Freezone Agents & Commercial Fit-Out Contractors.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-[#0F172A] text-xs font-semibold text-[#F8FAFC] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                100% Decision-Maker Only
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-[#0F172A] text-xs font-semibold text-[#F8FAFC] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                Zero Monthly Retainers
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-[#0F172A] text-xs font-semibold text-[#F8FAFC] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                Pay Strictly Per Show-Up
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
