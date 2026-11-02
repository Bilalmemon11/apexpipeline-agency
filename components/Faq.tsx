"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do you verify the intent of international founders?",
      answer:
        "We combine firmographic intent signals with strict human pre-qualification. Before any executive is booked onto your calendar, our outbound analysts verify: registered executive status (Companies House, commercial registers), active company formation or office search initiatives, verified capital budget, and a strict 30-to-90 day deployment timeline.",
    },
    {
      question: "What happens if a prospect cancels or no-shows?",
      answer:
        "You pay exactly AED 0. Our pay-per-qualified-show model strictly defines a billable event as a prospect who meets all qualification criteria AND attends your video conference for at least 15 minutes. If a prospect reschedules, cancels, or fails to join, the slot is automatically re-booked or discarded at zero financial charge to you.",
    },
    {
      question: "How quickly can our outbound pipeline go live?",
      answer:
        "From signing the performance agreement, our infrastructure warmup, custom domain setup, ICP calibration, and initial outreach sequence take between 7 to 10 business days. You will typically see your first vetted international meetings appearing on your calendar within week two.",
    },
    {
      question: "Do we need to provide internal sales scripts or marketing assets?",
      answer:
        "No. ApexPipeline runs a 100% turnkey cold outbound infrastructure. We architect the custom outreach sequences, write all copy tailored to foreign founders expanding into the UAE, configure isolated secondary domains, and execute multi-channel prospecting without pulling resources from your internal staff.",
    },
    {
      question: "How does the onboarding escrow and pay-per-show billing work?",
      answer:
        "Partners deposit a fully refundable onboarding escrow covering their initial batch of qualified show-ups. As qualified meetings occur and are validated against the 15-minute standard, the flat agreed fee is deducted. If at any time you wish to pause or withdraw, all remaining unspent escrow funds are refunded immediately.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-[#0A1128] border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-[#00E5FF] uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Clear Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            Everything you need to know about our guaranteed outbound infrastructure and pay-per-show terms.
          </p>
        </div>

        {/* Collapsible Panels */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#00E5FF]/40 bg-[#131F37]/90 shadow-cyan-glow"
                    : "border-white/10 bg-[#0F172A]/70 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "border-[#00E5FF] bg-[#00E5FF]/10 text-[#00E5FF] rotate-180"
                        : "border-white/10 bg-white/5 text-[#94A3B8]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-white/[0.06] text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center">
          <p className="text-xs text-[#94A3B8]">
            Have an edge case or specific jurisdictional targeting requirement?{" "}
            <a href="#booking" className="text-[#00E5FF] font-semibold hover:underline">
              Ask our outbound team on a 15-minute briefing &rarr;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
