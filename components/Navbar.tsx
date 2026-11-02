"use client";

import React, { useState } from "react";
import { ArrowRight, Menu, X, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#0A1128]/85 border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#0070F3] p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-cyan-glow">
            <div className="w-full h-full bg-[#0A1128] rounded-[10px] flex items-center justify-center">
              <span className="relative flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-[#00E5FF] transform -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white flex items-center">
              Apex<span className="text-[#00E5FF]">Pipeline</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#94A3B8]">
              UAE Enterprise Outbound
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#comparison"
            className="text-sm font-medium text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
          >
            Why Apex
          </a>
          <a
            href="#mechanism"
            className="text-sm font-medium text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
          >
            The Mechanism
          </a>
          <a
            href="#criteria"
            className="text-sm font-medium text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
          >
            Performance Model
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
          >
            FAQ
          </a>
        </nav>

        {/* Right Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8] px-3 py-1 rounded-full border border-white/5 bg-white/[0.02]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Dubai Gateway Active</span>
          </div>
          <a
            href="#booking"
            className="relative group overflow-hidden rounded-lg bg-[#00E5FF] px-5 py-2.5 text-sm font-bold text-[#0A1128] transition-all duration-300 hover:shadow-cyan-glow hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Book Strategy Call
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#0A1128]/95 backdrop-blur-2xl px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#94A3B8] hover:text-[#00E5FF] py-2"
            >
              Why Apex
            </a>
            <a
              href="#mechanism"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#94A3B8] hover:text-[#00E5FF] py-2"
            >
              The Mechanism
            </a>
            <a
              href="#criteria"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#94A3B8] hover:text-[#00E5FF] py-2"
            >
              Performance Model
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#94A3B8] hover:text-[#00E5FF] py-2"
            >
              FAQ
            </a>
          </div>
          <div className="pt-4 border-t border-white/10">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#00E5FF] px-5 py-3 text-sm font-bold text-[#0A1128] shadow-cyan-glow"
            >
              Book Strategy Call
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
