"use client";

import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Building2,
  Mail,
  User,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState("Tomorrow");
  const [selectedTime, setSelectedTime] = useState("11:00 AM (GST - Dubai)");
  const [isBooked, setIsBooked] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    focus: "Business Setup & Freezone Licensing",
  });

  const dates = [
    { label: "Today", date: "Urgent Slot" },
    { label: "Tomorrow", date: "Recommended" },
    { label: "Wednesday", date: "3 Slots Open" },
    { label: "Thursday", date: "4 Slots Open" },
  ];

  const times = [
    "10:00 AM (GST - Dubai)",
    "11:30 AM (GST - Dubai)",
    "02:00 PM (GST - Dubai)",
    "04:30 PM (GST - Dubai)",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
  };

  return (
    <section id="booking" className="relative py-24 bg-[#0A1128] border-t border-white/[0.06] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#00E5FF]/10 blur-[180px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-xs font-semibold text-[#00E5FF] uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
            Executive Calendar Reservation
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Ready to Lock In 3 to 5 Qualified UAE Corporate Meetings Next Week?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
            Book a 15-minute alignment call to review our current lead inventory and verify if your firm fits our partner criteria.
          </p>
        </div>

        {/* Booking Container / Scheduler Wrapper */}
        <div className="max-w-4xl mx-auto rounded-3xl border-2 border-[#00E5FF]/30 bg-gradient-to-b from-[#131F37] to-[#0F172A] p-6 sm:p-10 shadow-cyan-glow-lg relative">
          {/* Urgency Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">15-Minute Pipeline Feasibility Briefing</h4>
                <p className="text-xs text-[#94A3B8]">Dubai Executive Working Hours (GST / GMT+4)</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              2 Partner Allocations Remaining for Q4
            </div>
          </div>

          {!isBooked ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date & Time Selector */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
                    1. Select Available Date
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {dates.map((d, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setSelectedDate(d.label)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selectedDate === d.label
                            ? "border-[#00E5FF] bg-[#00E5FF]/15 text-white shadow-cyan-glow"
                            : "border-white/10 bg-[#0F172A] text-[#94A3B8] hover:border-white/20"
                        }`}
                      >
                        <div className="text-sm font-bold">{d.label}</div>
                        <div className="text-[10px] text-[#00E5FF] font-medium">{d.date}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
                    2. Select Preferred Time (GST)
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {times.map((t, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedTime(t)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          selectedTime === t
                            ? "border-[#00E5FF] bg-[#00E5FF]/15 text-white shadow-cyan-glow"
                            : "border-white/10 bg-[#0F172A] text-[#94A3B8] hover:border-white/20"
                        }`}
                      >
                        <div className="text-xs font-semibold">{t}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form Input Details */}
              <div className="pt-6 border-t border-white/10">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
                  3. Executive & Firm Information
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-[#94A3B8]" />
                    <input
                      required
                      type="text"
                      placeholder="Your Full Name (Managing Director / Partner)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0F172A] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#94A3B8]" />
                    <input
                      required
                      type="email"
                      placeholder="Corporate Work Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0F172A] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>

                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-3.5 w-4 h-4 text-[#94A3B8]" />
                    <input
                      required
                      type="text"
                      placeholder="Company Name (e.g. Dubai CSP, Freezone Agency)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#0F172A] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#94A3B8]" />
                    <input
                      required
                      type="tel"
                      placeholder="Direct Phone / WhatsApp (+971...)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0F172A] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs text-[#94A3B8] mb-1.5 font-medium">
                    Primary Service Focus
                  </label>
                  <select
                    value={formData.focus}
                    onChange={(e) => setFormData({ ...formData, focus: e.target.value })}
                    className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="Business Setup & Freezone Licensing">
                      Business Setup & Freezone Licensing
                    </option>
                    <option value="Corporate Tax & Bank Account Restructuring">
                      Corporate Tax & Bank Account Restructuring
                    </option>
                    <option value="Commercial Office Fit-Out & Turnkey Contracting">
                      Commercial Office Fit-Out & Turnkey Contracting
                    </option>
                    <option value="Mainland / Corporate Sponsorship Services">
                      Mainland / Corporate Sponsorship Services
                    </option>
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#00E5FF] py-4 text-base font-bold text-[#0A1128] transition-all duration-300 hover:shadow-cyan-glow hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 mt-4"
              >
                <span>Confirm 15-Minute Pipeline Allocation Call</span>
                <ArrowRight className="w-5 h-5 text-[#0A1128]" />
              </button>
            </form>
          ) : (
            /* Confirmation State */
            <div className="py-12 text-center space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Slot Confirmed for {selectedDate} at {selectedTime}
              </h3>
              <p className="text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{formData.name || "Executive"}</strong>. An invite with
                the Google Meet link and preliminary targeting dossier has been dispatched to{" "}
                <strong className="text-white">{formData.email || "your email"}</strong>.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setIsBooked(false)}
                  className="px-6 py-2.5 rounded-lg border border-white/10 text-xs font-semibold text-[#94A3B8] hover:text-white"
                >
                  Change Slot or Re-book
                </button>
                <a
                  href={`https://wa.me/971500000000?text=Hi%20ApexPipeline,%20I%20just%20reserved%20a%20slot%20for%20${encodeURIComponent(
                    formData.company || "my firm"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-500 text-[#0A1128] text-xs font-bold hover:bg-emerald-400"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send WhatsApp Confirmation
                </a>
              </div>
            </div>
          )}

          {/* Direct WhatsApp Escalation Button (From PRD) */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-xs font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
                Prefer Instant Direct Discussion?
              </div>
              <div className="text-xs text-[#94A3B8] mt-0.5">
                Chat directly with our Dubai Outbound Principal on WhatsApp.
              </div>
            </div>

            <a
              href="https://wa.me/971500000000?text=Hello%20ApexPipeline%20Team.%20I%20run%20a%20UAE%20Corporate%20Consultancy%20and%20want%20to%20verify%20your%20current%20lead%20inventory%20for%20our%20sector."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-bold text-emerald-400 transition-all shadow-sm shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat Directly with an Outbound Specialist</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
