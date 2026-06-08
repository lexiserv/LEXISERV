"use client";

import React from "react";
import Link from "next/link";
import { Check, Shield, FileText, Sparkles, HelpCircle, ArrowRight, Layers, Users, Compass, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Hero Banner header */}
      <section className="py-16 md:py-24 relative overflow-hidden" id="about-hero">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-[20%] left-[20%] w-[30rem] h-[30rem] bg-brand-gold rounded-full blur-[130px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold"
          >
            ABOUT LEXISERV
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Making Legal <span className="text-brand-gold font-black drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Documentation</span> Simple.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-brand-gray-muted text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            At LEXISERV, we believe legal documentation, registrations, and compliance should not be complicated, confusing, or time-consuming.
          </motion.p>
        </div>
      </section>

      {/* Core Mission statement block */}
      <section className="py-12 md:py-20 border-t border-white/5 bg-brand-charcoal/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold">
              OUR MISSION
            </span>
            <p className="text-white font-display text-lg sm:text-2xl font-bold leading-relaxed">
              &ldquo;To make legal documentation and registration services accessible, professional, and hassle-free for individuals, businesses, professionals, startups, and NRI clients.&rdquo;
            </p>
          </div>

          <div className="max-w-2xl mx-auto text-brand-gray-muted text-xs sm:text-sm leading-relaxed space-y-4 text-left border-l-2 border-brand-gold/30 pl-5">
            <p>
              We understand that navigating documentation requirements, registrations, agreements, and regulatory processes can often feel overwhelming.
            </p>
            <p>
              Whether you are starting a business, protecting your brand, preparing important documents, or managing regulatory requirements, the process should be clear, transparent, and efficient.
            </p>
            <p className="font-semibold text-brand-gray-light">
              That’s where LEXISERV comes in.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve & What We Do: Split View */}
      <section className="py-20 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Who We Serve */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
                  TARGET AUDIENCE
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Who We Serve
                </h2>
              </div>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                LEXISERV provides documentation and registration support for:
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { title: "Individuals", desc: "For personal affidavits, rent agreements, and documentation needs." },
                  { title: "Entrepreneurs and Startups", desc: "For brand identity protection, new entity registrations, and setup coordination." },
                  { title: "Small and Medium Businesses", desc: "For licensing, dynamic regulatory status registrations, and local renewals." },
                  { title: "Professionals and Consultants", desc: "For robust commercial agreements and specialized transaction charters." },
                  { title: "NRI Clients Worldwide", desc: "For seamless, remote coordinator support across Indian municipal structures." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl bg-brand-charcoal/30 border border-white/5">
                    <Users className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-xs sm:text-sm font-semibold text-white">{item.title}</h4>
                      <p className="text-[10.5px] text-brand-gray-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-brand-gray-muted text-xs italic leading-relaxed pt-2">
                Our approach is designed to simplify procedures while ensuring accuracy, professionalism, and timely assistance throughout the process.
              </p>
            </div>

            {/* What We Do */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
                  OUR CAPABILITIES
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  What We Do
                </h2>
              </div>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                LEXISERV assists clients with a wide range of documentation and registration requirements, including:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Trademark Registration",
                  "LLP Registration",
                  "MSME Registration",
                  "FSSAI Registration",
                  "Proprietorship Registration",
                  "Copyright Registration",
                  "Contract Drafting",
                  "Legal Documentation",
                  "Rent Agreements",
                  "Affidavits and Documentation Support"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                    <Check className="w-4 h-4 text-brand-gold shrink-0" />
                    <span className="text-xs font-medium text-brand-gray-light">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-brand-gold/5 border border-brand-gold/10 mt-6">
                <p className="text-xs text-brand-gray-muted leading-relaxed">
                  <strong>Our goal</strong> is to provide a structured and transparent process that helps clients move forward with confidence.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Approach Section (Three Principles) */}
      <section className="py-20 md:py-28 bg-brand-charcoal/30 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3">
            <span className="text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
              GUIDING VALUES
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Our Approach
            </h2>
            <p className="text-brand-gray-muted text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              We focus on three design-first execution principles in our advisory coordination:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Simplicity",
                desc: "Legal and business documentation should be easy to understand. We aim to simplify complex processes into clear and manageable steps."
              },
              {
                title: "Transparency",
                desc: "Clients deserve clear communication and visibility throughout the process. We prioritize straightforward guidance and professional support."
              },
              {
                title: "Reliability",
                desc: "Accuracy, responsiveness, and professionalism remain at the core of everything we do."
              }
            ].map((p, idx) => (
              <div key={idx} className="bg-brand-dark/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-[30px] pointer-events-none" />
                <span className="text-2xl font-mono text-brand-gold/40 block mb-4 font-bold">0{idx + 1}</span>
                <h3 className="font-display text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting India and NRI Clients Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-charcoal to-brand-dark rounded-2xl border border-white/10 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <Globe className="w-96 h-96 absolute -right-12 -bottom-12 text-white" />
            </div>

            <div className="relative z-10 max-w-3xl space-y-4 text-left">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-brand-gold/10 border border-brand-gold/20 text-[9px] text-brand-gold font-mono uppercase font-bold tracking-widest">
                GLOBAL SUPPORT
              </span>
              <h3 className="font-display text-xl sm:text-3xl font-extrabold text-white">
                Supporting India and NRI Clients
              </h3>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                Today’s world is increasingly digital and connected. Many clients require assistance from different cities, states, or even countries.
              </p>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                LEXISERV is designed to support both India-based and NRI clients through a streamlined digital-first process, making documentation and registrations more convenient and accessible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose LEXISERV */}
      <section className="py-20 bg-brand-charcoal/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
                ESTABLISHED VALUE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Why Choose LEXISERV
              </h2>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                We focus on delivering a smooth experience so that clients can spend less time dealing with paperwork and more time focusing on their personal and business goals.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Transparent Process", desc: "No dynamic markups or custom surprises." },
                { title: "Professional Guidance", desc: "Strict, compliant templates matching your needs." },
                { title: "End-to-End Coordination", desc: "Dahisar East local registry and MCA coordination." },
                { title: "Affordable Solutions", desc: "Reasonable price tiers tailored for growing startups." },
                { title: "Timely Communication", desc: "Prompt, honest notifications on application milestones." },
                { title: "Digital-First Convenience", desc: "Remote workflow coordination directly via secure web channels." }
              ].map((c, idx) => (
                <div key={idx} className="p-4 bg-brand-dark/40 border border-white/5 rounded-xl space-y-1 text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                    {c.title}
                  </h4>
                  <p className="text-[11px] text-brand-gray-muted leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Our Mission CTA */}
      <section className="py-20 md:py-28 border-t border-white/5 text-center bg-gradient-to-t from-brand-charcoal/20 to-transparent">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold">
              THE BOTTOM LINE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black text-white italic drop-shadow-[0_0_15px_rgba(212,175,55,0.45)]">
              Making Legal Documentation Simple.
            </h2>
            <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              Every service, process, and interaction at LEXISERV is guided by this principle. Whether you are an individual requiring documentation support, a startup taking its first steps, a growing business managing registrations, or an NRI seeking assistance from abroad, LEXISERV is committed to providing dependable, professional, and straightforward support.
            </p>
          </div>

          <div className="pt-4">
            <Link
              href="/contact?init=get-started"
              className="px-8 py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-extrabold text-xs sm:text-sm tracking-widest uppercase rounded shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] active:scale-95 inline-flex items-center gap-2"
              id="about-cta-get-started"
            >
              <span className="italic">Let&rsquo;s Handle the Paperwork, So You Can Focus on What Matters</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
