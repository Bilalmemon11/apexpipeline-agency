"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, Lock, Clock, UserCheck, Compass, DollarSign, FileCheck } from "lucide-react";

export default function Criteria() {
  const agreementPoints = [
    {
      title: "Zero Monthly Retainers",
      desc: "Unlike traditional agencies that charge AED 8k-15k per month upfront with zero accountability, we charge AED 0 in monthly retainers.",
      icon: DollarSign,
    },
    {
      title: "No Locked 3-Month or Annual Contracts",
      desc: "Work with us on an agile, rolling basis. If we do not place qualified prospects on your calendar, you can pause or discontinue at any second.",
      icon: Lock,
    },
    {
      title: "Refundable Onboarding Escrow",
      desc: "Flat agreed AED fee strictly deducted per verified show-up from your onboarding escrow balance. Unused funds remain 100% refundable upon request.",
      icon: FileCheck,
    },
  ];

  const qualificationStandards = [
    {
      title: "Verified Decision-Maker Title",
      badge: "C-Level / Owner",
      desc: "Prospect must be registered as Founder, Co-Founder, Managing Director, CEO, or Partner. No junior coordinators or agency intermediaries.",
    },
    {
      title: "Documented High-Intent Expansion",
      badge: "Active Formation / Fit-Out",
      desc: "Actively planning UAE entity incorporation, holding company formation, corporate tax structuring, or acquiring commercial fit-out space in Dubai/Abu Dhabi.",
    },
    {
      title: "15-Minute Verified Attendance",
      badge: "Strict Attendance",
      desc: "The prospect must attend the scheduled video conference (Google Meet / Microsoft Teams / Zoom) and engage for a minimum of 15 minutes with your senior team.",
    },
    {
      title: "Immediate 30-to-90 Day Timeline",
      badge: "Budget & Readiness",
      desc: "Prospect possesses active capital allocated for formation and licensing within the next 30 to 90 days, not speculative multi-year research.",
    },
  ];

  return (
    <section id="criteria" className="relative py-24 bg-[#0A1128] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-[#00E5FF] uppercase tracking-wider mb-4">
            Zero-Resistance Framework
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            The Performance Model & Qualification Criteria
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            We removed every ounce of buyer friction. We only get paid when you sit across from genuine, qualified
            business decision-makers.
          </p>
        </div>

        {/* 2 Big Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 1: Our Zero-Risk Agreement (5 Cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0F172A] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#0070F3]/10 blur-3xl pointer-events-none rounded-full" />
            
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00E5FF] mb-2">
                <ShieldCheck className="w-4 h-4" />
                Guaranteed Contract Terms
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Our Zero-Risk Agreement
              </h3>

              <div className="space-y-6">
                {agreementPoints.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#131F37] border border-white/10 flex items-center justify-center text-[#00E5FF] shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Escrow Guarantee Pill */}
            <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5 text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                100% Escrow Protection
              </div>
              If a booked lead does not attend or fails our strict 15-minute qualification threshold, it is automatically waived or credited back. Zero debates.
            </div>
          </div>

          {/* Card 2: The "Qualified Prospect" Standard (7 Cols) */}
          <div className="lg:col-span-7 rounded-2xl border-2 border-[#00E5FF]/30 bg-[#131F37]/80 p-6 sm:p-8 flex flex-col justify-between relative shadow-cyan-glow">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E5FF]/10 blur-3xl pointer-events-none rounded-full" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                    Billable Trigger Checklist
                  </div>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    The &ldquo;Qualified Prospect&rdquo; Standard
                  </h3>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                  All 4 Criteria Mandatory
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qualificationStandards.map((std, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl border border-white/10 bg-[#0F172A]/80 p-4 hover:border-[#00E5FF]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-white">{std.title}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#00E5FF] bg-[#00E5FF]/10 px-2 py-0.5 rounded">
                        {std.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      {std.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Verification SLA */}
            <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
              <span className="flex items-center gap-1.5 text-white">
                <Clock className="w-4 h-4 text-[#00E5FF]" />
                Audited after every call via recording or summary note
              </span>
              <a
                href="#booking"
                className="text-[#00E5FF] font-semibold hover:underline inline-flex items-center gap-1"
              >
                Schedule Capacity Alignment &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
