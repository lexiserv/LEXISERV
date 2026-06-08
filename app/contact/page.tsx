"use client";

import React, { useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, ShieldCheck, Landmark, MessageSquare, ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LeadForm from "@/components/LeadForm";

function ContactContent() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll smoothly to form if user clicked a general Get Started trigger
    const initVal = searchParams.get("init");
    if (initVal && formRef.current) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Hero Banner header */}
      <section className="py-12 md:py-20 relative overflow-hidden" id="contact-hero">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-[30%] right-[20%] w-[32rem] h-[32rem] bg-brand-gold rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
            COMMUNICATION GATEWAY
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-light tracking-tight text-white">
            Initiate Consultation <span className="italic font-serif text-brand-gold">Case</span>
          </h1>
          <p className="text-brand-gray-muted text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Reach out via our secure digital ledger form or fast-track your case with our direct encrypted WhatsApp routing channel.
          </p>
        </div>
      </section>

      {/* Grid: Coordinates on left, Lead form on Right */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Coordinates Column */}
            <div className="lg:col-span-5 space-y-8 text-left">
              
              <div className="space-y-4">
                <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
                  OFFICE COORDINATION
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Get in Touch with our Advisory Desk.
                </h2>
                <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                  Have compliance questions or need customized document deeds drafted? Connect now. Our registered physical coordinators execute filings directly.
                </p>
              </div>

              {/* Coordinates Cards */}
              <div className="space-y-4" id="contact-details-cards">
                
                {/* 1. Office Location */}
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 flex gap-4 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white mb-1 uppercase tracking-wide">Registered Office Address</h4>
                    <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed font-light">
                      Dahisar East, Mumbai, Maharashtra, India.
                    </p>
                    <span className="text-[10px] text-brand-gold-muted mt-1 uppercase block font-semibold font-mono tracking-wider">
                      Physical Coordination Hub
                    </span>
                  </div>
                </div>

                {/* 2. Direct General Email */}
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 flex gap-4 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white mb-1 uppercase tracking-wide">Electronic Enquiries</h4>
                    <a href="mailto:advisory@lexiserv.com" className="text-brand-gray-light hover:text-brand-gold transition-colors text-xs sm:text-sm">
                      advisory@lexiserv.com
                    </a>
                    <p className="text-[10px] text-brand-gray-muted mt-1">Average Response SLA: under 2 Business Hours</p>
                  </div>
                </div>

                {/* 3. WhatsApp Direct */}
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 flex gap-4 hover:border-emerald-500/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-emerald-500 shrink-0">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white mb-1 uppercase tracking-wide">Instant WhatsApp Advisory</h4>
                    <a
                      href="https://wa.me/918055513330"
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-gray-light hover:text-brand-gold transition-all text-xs sm:text-sm font-semibold inline-flex items-center gap-1"
                      id="wa-direct-link"
                    >
                      +91 80555 13330
                      <ExternalLink size={12} className="text-brand-gray-muted" />
                    </a>
                    <p className="text-[10px] text-brand-gray-muted mt-1 font-light">24/7 Secure remote channels for Global and domestic builders.</p>
                  </div>
                </div>

              </div>

              {/* Data Safety Seal */}
              <div className="p-5 rounded-xl border border-dashed border-emerald-500/20 bg-emerald-500/5 text-left flex gap-3">
                <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                <p className="text-[11px] text-brand-gray-muted leading-relaxed">
                  <strong>Corporate Data Protection Seal:</strong> All documents, PAN inputs, and agreements shared with LEXISERV are protected with industry-standard security. We never sell, lease, or syndicate client details to independent marketing rosters.
                </p>
              </div>

            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7" ref={formRef} id="contact-form-block">
              <LeadForm />
            </div>

          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-dark flex items-center justify-center font-sans text-brand-gray-muted text-xs">
        Preparing Secure Gateway...
      </div>
    }>
      <ContactContent />
    </Suspense>
  );
}
