"use client";

import React from "react";
import Link from "next/link";
import { Globe, ShieldCheck, Mail, Send, CheckCircle, ArrowRight, FileCheck, HelpCircle, PhoneCall, ReceiptText } from "lucide-react";
import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LeadForm from "@/components/LeadForm";

export default function NRIServicesPage() {
  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Hero Header */}
      <section className="py-12 md:py-20 relative overflow-hidden" id="nri-hero">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-[30%] right-[10%] w-[35rem] h-[35rem] bg-brand-gold/10 rounded-full blur-[140px]" />
          <Globe className="w-80 h-80 text-white/5 absolute left-10 bottom-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
              CROSS-BORDER DIVISION
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-light tracking-tight text-white leading-tight">
              Indian Compliance &amp;<br />
              <span className="italic font-serif text-brand-gold">Remote Documentation</span> for NRI Clients.
            </h1>
            <p className="text-brand-gray-muted text-xs sm:text-sm md:text-base leading-relaxed">
              Living outside India shouldn&apos;t make managing your property leases, entity setups, or municipal document registrations a regulatory headache. LEXISERV provides expert remote-first support, removing the need for inter-continental travel.
            </p>
          </div>
        </div>
      </section>

      {/* Main Highlights Grid */}
      <section className="py-12 md:py-20 border-t border-white/5 bg-brand-charcoal/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Block detailing core NRI practices */}
            <div className="lg:col-span-7 space-y-12">
              
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-light tracking-tight text-white border-b border-white/10 pb-2">
                  Specialized NRI <span className="italic font-serif text-brand-gold">Assistance Channels</span>
                </h2>
                <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                  We structure a comprehensive suite of remote execution protocols tailored for NRIs in the USA, UK, UAE, Canada, and Australia. These processes meet strict Indian statutory standards under state land acts and Ministry corporate laws.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl space-y-3 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold text-lg">
                    <FileCheck />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">Remote Lease/Rent Support</h3>
                  <p className="text-brand-gray-muted text-xs leading-relaxed font-light">
                    We manage custom drafting of leave-and-license agreements for your Indian properties, securing premium security deposits and handling tenant stamp notary verification remotely in Mumbai.
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl space-y-3 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold text-lg">
                    <Globe />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">Indian Startup / LLP Setup</h3>
                  <p className="text-brand-gray-muted text-xs leading-relaxed font-light">
                    Incorporate an Indian Limited Liability Partnership (LLP) or Private Limited subsidiary remotely. We map resident nominee directors and capture digital signatures from overseas.
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl space-y-3 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold text-lg">
                    <ReceiptText />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">Power of Attorney (POA) Preparation</h3>
                  <p className="text-brand-gray-muted text-xs leading-relaxed font-light">
                    Custom Drafting of Special or General Power of Attorney papers in accordance with Indian consular policies, ensuring validity before physical sub-registrars.
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl space-y-3 hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded bg-white/[0.02] flex items-center justify-center text-brand-gold text-lg">
                    <PhoneCall />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">Consular Liaison Advisory</h3>
                  <p className="text-brand-gray-muted text-xs leading-relaxed font-light">
                    Guiding you through the specific validation, stamp duties, and registration criteria demanded by municipal offices and state boards under Indian jurisdiction rules.
                  </p>
                </div>

              </div>

              {/* Secure Workflow block */}
              <div className="bg-white/5 backdrop-blur-2xl p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4 hover:border-brand-gold/20 transition-all duration-300">
                <h3 className="font-display font-bold text-white text-md sm:text-lg">
                  Overseas Encrypted Communication Workflow
                </h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  We leverage parallelized communication systems of WhatsApp, secure PDF integrations, and tracking notifications to execute compliance files cleanly.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold">Phase 1: Digital Upload</span>
                    <p className="text-[11px] text-brand-gray-muted">Share identity proofs via encrypted cloud folder channels.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold">Phase 2: Local Verification</span>
                    <p className="text-[11px] text-brand-gray-muted">LEXISERV experts interface with Mumbai registry boards & notaries.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold">Phase 3: DHL Courier</span>
                    <p className="text-[11px] text-brand-gray-muted">Original verified documents dispatched to your international address.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column Sticky lead form for NRIs */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <LeadForm initialServiceSlug="NRI Documentation Support" />
            </div>

          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
