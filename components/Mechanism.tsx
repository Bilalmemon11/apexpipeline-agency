"use client";

import React from "react";
import { Crosshair, UserCheck, CalendarCheck, ShieldCheck, ArrowRight, Database, Search, FileText } from "lucide-react";

export default function Mechanism() {
  const steps = [
    {
      step: "01",
      title: "Target Account Engineering",
      subtitle: "Precision Foreign Entity Identification",
      desc: "Identifying foreign business entities in the UK, Europe, and GCC actively searching for UAE expansion, corporate tax restructuring, or freezone licensing.",
      icon: Crosshair,
      details: [
        "Cross-referencing UK Companies House, European Registries & GCC directories",
        "Signal tracking: International hiring, funding rounds, and tax domicile queries",
        "Direct verified contact routing to active C-Suite decision-makers",
      ],
      badge: "Market Intelligence",
    },
    {
      step: "02",
      title: "Strict Protocol Vetting",
      subtitle: "Zero Tire-Kicker Toleration",
      desc: "Every prospect is pre-screened for: minimum incorporation budget, registered executive designation, and an immediate 30-to-90 day deployment timeline.",
      icon: UserCheck,
      details: [
        "Minimum corporate formation or fit-out budget confirmed upfront",
        "Must hold active C-Suite, Founder, Owner, or Managing Director title",
        "Disqualification of visa hunters, freelancers, and exploratory students",
      ],
      badge: "Qualification Engine",
    },
    {
      step: "03",
      title: "Direct Calendar Insertion",
      subtitle: "Seamless Calendar Integration",
      desc: "Qualified executives choose a time slot directly on your sales team’s schedule. You receive the calendar invite along with a full discovery brief before the call.",
      icon: CalendarCheck,
      details: [
        "Native sync with Google Calendar, Microsoft Outlook, or Calendly",
        "Comprehensive Discovery Brief delivered 24h prior to video conference",
        "Automatic SMS & WhatsApp attendee reminder cadence ensuring show-up",
      ],
      badge: "Calendar Pipeline",
    },
  ];

  return (
    <section id="mechanism" className="relative py-24 bg-[#0A1128] border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0070F3]/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-[#00E5FF] uppercase tracking-wider mb-4">
            How The Machine Operates
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            The 3-Step Outbound Mechanism
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            A programmatic, high-precision acquisition protocol designed to flood your calendar with high-ticket
            international clients without your team lifting a finger.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="relative rounded-2xl border border-white/10 bg-[#0F172A]/90 hover:border-[#00E5FF]/50 transition-all duration-300 p-8 flex flex-col justify-between group hover:shadow-cyan-glow"
              >
                {/* Step Number Top Watermark */}
                <div className="absolute top-6 right-6 text-4xl font-black text-white/5 group-hover:text-[#00E5FF]/10 transition-colors pointer-events-none">
                  {item.step}
                </div>

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#131F37] border border-white/10 flex items-center justify-center text-[#00E5FF] group-hover:border-[#00E5FF]/40 group-hover:scale-105 transition-all shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/20 px-2.5 py-1 rounded-md">
                      {item.badge}
                    </span>
                  </div>

                  {/* Step Title */}
                  <div className="text-xs font-mono font-bold text-[#00E5FF] tracking-wider mb-1">
                    STEP {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#00E5FF] transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs text-[#94A3B8] font-medium mb-4">
                    {item.subtitle}
                  </div>

                  {/* Core Description */}
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  {/* Bullet Details */}
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                    {item.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-1.5 shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Step Indicator */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Protocol Phase {item.step}/03</span>
                  <span className="text-[#00E5FF] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Automated & Vetted &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Mechanism Banner */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#131F37]/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center text-[#00E5FF] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Every meeting comes with an Intelligence Brief</div>
              <div className="text-xs text-[#94A3B8]">Company name, current jurisdiction, intended license activity, and contact direct mobile.</div>
            </div>
          </div>
          <a
            href="#booking"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white hover:text-[#00E5FF] transition-all"
          >
            Review Sample Brief
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
