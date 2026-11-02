"use client";

import React from "react";
import { XCircle, CheckCircle2, AlertTriangle, Sparkles, TrendingDown, TrendingUp } from "lucide-react";

export default function Comparison() {
  const traditionalPoints = [
    {
      title: "Burning AED 10,000+ Monthly on Generalist Ads",
      desc: "Wasting capital on generic Google and Meta ad clicks with volatile CPMs and untracked pipeline ROI.",
    },
    {
      title: "Inundated with Tire-Kickers & Low-Budget Visa Seekers",
      desc: "Your senior consultants spend 60% of their workday filtering out individual job/visa queries and students.",
    },
    {
      title: "Internal Sales Teams Cold Prospecting with Sub-1% Responses",
      desc: "Burning high-salary headcount on manual LinkedIn and cold emailing without verified domain infrastructure.",
    },
    {
      title: "Fixed Agency Retainers Billed Every 30 Days Regardless",
      desc: "Marketing retainers deducted every month whether you closed AED 500,000 or zero qualified corporate meetings.",
    },
  ];

  const apexPoints = [
    {
      title: "Laser-Targeted Multi-Channel Outbound",
      desc: "Dedicated enterprise outbound engine focused exclusively on foreign decision-makers actively seeking UAE operations.",
    },
    {
      title: "Strict Manual Vetting Protocol",
      desc: "Every single contact is screened for verified corporate capital, decision authority, and immediate 30-90 day deployment.",
    },
    {
      title: "Confirmed Calendar Insertion (Google/Outlook)",
      desc: "Qualified executives schedule directly into your consultants' diaries with a complete intelligence dossier prior to call.",
    },
    {
      title: "Pure Performance Alignment (Pay Per Qualified Show)",
      desc: "Zero monthly agency retainers. You pay strictly when a qualified decision-maker attends your video conference for 15+ minutes.",
    },
  ];

  return (
    <section id="comparison" className="relative py-24 bg-[#0A1128] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-[#00E5FF] uppercase tracking-wider mb-4">
            Structural Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
            Stop Paying for <span className="text-rose-400">Impressions</span>. Start Paying for{" "}
            <span className="text-[#00E5FF]">Show-Ups</span>.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            Traditional lead generation misaligns agency incentives with your revenue. Here is how our high-intent
            outbound infrastructure changes the economics.
          </p>
        </div>

        {/* 2-Column Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Column 1: Traditional Way (Red/Grey Hue) */}
          <div className="rounded-2xl border border-rose-500/20 bg-[#0F172A]/70 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-rose-500/30 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-3xl pointer-events-none rounded-full" />
            
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-rose-500/15">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
                    <TrendingDown className="w-4 h-4" />
                    The Broken Model
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    Standard Retainer Agencies & Generalist Ads
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6 text-rose-400" />
                </div>
              </div>

              {/* Points */}
              <div className="mt-6 space-y-5">
                {traditionalPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-rose-200/90">{point.title}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">{point.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary Bar */}
            <div className="mt-8 pt-5 border-t border-rose-500/15 bg-rose-500/[0.03] -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-5">
              <div className="flex items-center justify-between text-xs text-rose-300">
                <span className="font-semibold uppercase tracking-wider">Client Risk Exposure</span>
                <span className="font-bold text-rose-400">100% On Client (Retainer Locked)</span>
              </div>
            </div>
          </div>

          {/* Column 2: ApexPipeline Way (Cyan Glow/Highlighted) */}
          <div className="rounded-2xl border-2 border-[#00E5FF]/40 bg-gradient-to-b from-[#131F37] to-[#0F172A] p-6 sm:p-8 flex flex-col justify-between relative shadow-cyan-glow overflow-hidden group hover:border-[#00E5FF]/60 transition-all">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#00E5FF]/15 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute top-2 right-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00E5FF]/20 border border-[#00E5FF]/40 text-[11px] font-bold text-[#00E5FF] tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                GUARANTEED OUTCOME
              </span>
            </div>

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#00E5FF]/20">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                    <TrendingUp className="w-4 h-4" />
                    The High-Performance Protocol
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    Direct High-Intent Outbound Infrastructure
                  </h3>
                </div>
              </div>

              {/* Points */}
              <div className="mt-6 space-y-5">
                {apexPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">{point.title}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">{point.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary Bar */}
            <div className="mt-8 pt-5 border-t border-[#00E5FF]/20 bg-[#00E5FF]/[0.05] -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-5">
              <div className="flex items-center justify-between text-xs text-cyan-200">
                <span className="font-semibold uppercase tracking-wider">Client Risk Exposure</span>
                <span className="font-bold text-[#00E5FF] flex items-center gap-1">
                  Zero Retainer (100% Performance-Guaranteed)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
