"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0A1128] border-t border-white/[0.08] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#0070F3] p-[1px]">
                <div className="w-full h-full bg-[#0A1128] rounded-[7px] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-[#00E5FF] transform -rotate-45" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Apex<span className="text-[#00E5FF]">Pipeline</span>
              </span>
            </a>
            <p className="mt-2 text-xs text-[#94A3B8] max-w-sm">
              The guaranteed outbound pipeline engine for UAE Corporate Service Providers, Freezone Agents & Fit-Out Contractors.
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#94A3B8]">
            <a href="#criteria" className="hover:text-[#00E5FF] transition-colors">
              Performance Model
            </a>
            <a href="#" className="hover:text-[#00E5FF] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#00E5FF] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#00E5FF] transition-colors">
              UAE Compliance Framework
            </a>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.05] text-xs text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium">All systems operational (UAE Gateway Active)</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]/60">
          <div>
            &copy; 2026 ApexPipeline. All rights reserved.
          </div>
          <div>
            Operating in Dubai, DIFC, ADGM & International Freezones.
          </div>
        </div>
      </div>
    </footer>
  );
}
