"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Shield,
  Clock,
  Briefcase,
  Globe,
  Award,
  ChevronRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle,
  HelpCircle,
  ChevronDown
} from "lucide-react";
import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import DocumentChecklist from "@/components/DocumentChecklist";
import { SERVICES_DATA } from "@/data/services";
import { INSIGHTS_DATA } from "@/data/insights";

// Custom animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

export default function HomePage() {
  // Convert our services mapping into home components array
  const servicesList = Object.values(SERVICES_DATA);
  const insightsList = Object.values(INSIGHTS_DATA);

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden selection:bg-brand-gold/20 selection:text-white font-sans text-brand-gray-light">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden md:py-32" id="hero-section">
        {/* Subtle Animated Gold Premium Background Elements */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[35rem] h-[35rem] bg-brand-gold/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-brand-gold-muted/5 rounded-full blur-[150px] animate-pulse" />
          {/* Subtle grid mesh */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/5 py-1.5 px-3 rounded-full"
              >
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                <span className="text-xs text-brand-gold font-medium italic tracking-wide drop-shadow-[0_0_10px_rgba(212,175,55,0.85)]">
                  Strategic Legal Advisory and Guidance
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              >
                Simplifying <span className="italic text-brand-gold font-black drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Documentation, Registration &</span> Compliance.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-brand-gray-muted text-base sm:text-lg leading-relaxed max-w-xl"
              >
                Professional, affordable and reliable legal documentation and registration services for individuals, businesses and NRI clients across India.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3.5"
              >
                <Link
                  href="#services-section"
                  className="px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs tracking-wider uppercase rounded transition-all text-center cursor-pointer shadow-lg active:scale-[0.98]"
                  id="explore-services-hero-btn"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-brand-gray-light font-display font-semibold text-xs tracking-wider uppercase rounded transition-all text-center cursor-pointer active:scale-[0.98]"
                  id="contact-us-hero-btn"
                >
                  Contact Us
                </Link>
              </motion.div>

              {/* Status Points */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5 max-w-xs"
              >
                <div>
                  <h4 className="text-white font-display font-bold text-lg">Remote</h4>
                  <p className="text-[10px] text-brand-gray-muted uppercase tracking-wider">Fully Online Support</p>
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-lg">Bespoke</h4>
                  <p className="text-[10px] text-brand-gray-muted uppercase tracking-wider">Expert Advisory</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column Abstract Graphic */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative p-1 bg-gradient-to-br from-white/10 to-transparent rounded-2xl">
                <div className="bg-brand-charcoal rounded-[14px] p-6 text-left border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl" />
                  
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                    <span className="text-[11px] font-mono text-brand-gold-muted tracking-widest uppercase">
                      LEXISERV DIGITAL INTERACTION
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-2">Secure Consultancy Portal</h3>
                  <p className="text-xs text-brand-gray-muted leading-relaxed mb-6">
                    We manage complete statutory workflows remote-first. Get certified LLP, Trademark, FSSAI, MSME and Agreements from Dahisar East, Mumbai.
                  </p>

                  <div className="space-y-3.5 mb-6">
                    {[
                      "Complete Remote Digital Drafting",
                      "Government Fee Audits & Receipts",
                      "No Paperwork Delivery Friction",
                      "Corporate Seal Support & Courier"
                    ].map((bullet, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs text-brand-gray-light">
                        <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact?init=get-started"
                    className="w-full py-3 bg-white/[0.03] hover:bg-brand-gold hover:text-brand-dark transition-all rounded text-center text-xs font-semibold tracking-wider uppercase block border border-white/5 hover:border-brand-gold"
                    id="hero-widget-btn"
                  >
                    Initiate Setup Case
                  </Link>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-20 md:py-28 bg-brand-charcoal/50 border-y border-white/5" id="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header block */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
              Corporate & Personal Practices
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
              Our Professional Documentation & Registration Practices
            </h2>
            <p className="text-brand-gray-muted text-sm mt-3 leading-relaxed">
              We leverage modern digital-first workflows to provide transparent, accurate, and completely remote services. No traditional legal clichés or office visits required.
            </p>
          </div>

          {/* Cards Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            id="services-cards-grid"
          >
            {servicesList.map((service) => (
              <motion.div
                key={service.slug}
                variants={fadeInUp}
                className="bg-brand-dark/40 rounded-xl p-6 border border-white/5 flex flex-col justify-between hover:border-brand-gold/30 hover:bg-brand-dark/80 transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold-muted border border-brand-gold/20 px-2.5 py-1 rounded bg-brand-gold/5">
                      {service.category}
                    </span>
                    <span className="text-brand-gray-muted/40 group-hover:text-brand-gold transition-colors">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-brand-gray-muted text-xs leading-relaxed mb-6">
                    {service.tagline}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                  {/* Absolutely No Pricing. Link Learn More as instructed! */}
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-medium text-white group-hover:text-brand-gold flex items-center gap-1 transition-colors cursor-pointer"
                    id={`learn-more-${service.slug}`}
                  >
                    Learn More
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold uppercase tracking-widest hover:text-white transition-colors"
              id="view-all-services-btn"
            >
              Compare All Operations
              <ArrowUpRight size={14} />
            </Link>
          </div>

        </div>
      </section>

      {/* 3. NRI SERVICES HIGHLIGHTS */}
      <section className="py-20 md:py-28" id="nri-highlight-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-charcoal to-brand-dark rounded-2xl border border-white/10 p-8 md:p-12 relative overflow-hidden">
            {/* Background globe visual overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <Globe className="w-96 h-96 text-white absolute -right-20 -bottom-20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7 space-y-4 text-left">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-brand-gold/10 border border-brand-gold/20 text-[10px] text-brand-gold font-mono uppercase font-bold tracking-widest">
                  Global Integration
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Seamless India Legal Coordination for NRI & Global Clients
                </h2>
                <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed max-w-xl">
                  Living overseas should not compromise your Indian property deeds, municipal compliance, or business setups. LEXISERV supports NRIs globally with robust remote digital signatures, fast power of attorney assistance, and physical local registry liaisoning in Mumbai.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
                  {[
                    "Complete Remote digital coordination",
                    "India property & lease agreements support",
                    "Cross-border Indian Business setups",
                    "Digital communication & secure tracking"
                  ].map((hl, k) => (
                    <div key={k} className="flex items-center gap-2.5 text-xs text-brand-gray-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-stretch lg:items-end gap-3 justify-center">
                <Link
                  href="/nri-services"
                  className="px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs tracking-wider uppercase rounded transition-all text-center cursor-pointer shadow-lg active:scale-[0.98]"
                  id="explore-nri-services-btn"
                >
                  Explore NRI Services
                </Link>
                <a
                  href="https://wa.me/918055513330?text=Hi%20LEXISERV,%20I%20am%20calling%20from%20outside%20India%20regarding%20NRI%20legal%20support..."
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-brand-gray-light font-display font-semibold text-xs tracking-wider uppercase rounded transition-all text-center flex items-center justify-center gap-1.5"
                  id="wa-nri-cta"
                >
                  WhatsApp International
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* DOCUMENT CHECKLIST SECTION */}
      <section className="py-20 md:py-28 bg-brand-charcoal/30 border-t border-white/5" id="document-checklist-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DocumentChecklist />
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-20 md:py-28" id="how-it-works-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
              The Digital Workflow
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
              Transparent, Remote, Effortless
            </h2>
            <p className="text-brand-gray-muted text-sm mt-3">
              We have re-engineered standard paperwork workflows to eliminate physical meetings, hidden delays, and complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Visual connector lines for desktop */}
            <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-brand-gold/40 via-white/10 to-brand-gold/40 z-0" />

            {/* Step 1 */}
            <div className="bg-brand-charcoal/40 rounded-xl p-8 border border-white/5 text-center relative z-10">
              <span className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold font-display font-bold text-lg mx-auto mb-6">
                01
              </span>
              <h3 className="font-display text-lg font-bold text-white mb-2">Choose Service</h3>
              <p className="text-brand-gray-muted text-xs leading-relaxed">
                Select your required registration or documentation operation from our catalog. Calculate approximate timelines instantly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-brand-charcoal/40 rounded-xl p-8 border border-white/5 text-center relative z-10">
              <span className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold font-display font-bold text-lg mx-auto mb-6">
                02
              </span>
              <h3 className="font-display text-lg font-bold text-white mb-2">Submit Requirements</h3>
              <p className="text-brand-gray-muted text-xs leading-relaxed">
                Upload your basic identity credentials and requirements safely using our automated digital form. Zero courier hassles.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-brand-charcoal/40 rounded-xl p-8 border border-white/5 text-center relative z-10">
              <span className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold font-display font-bold text-lg mx-auto mb-6">
                03
              </span>
              <h3 className="font-display text-lg font-bold text-white mb-2">We Handle Everything</h3>
              <p className="text-brand-gray-muted text-xs leading-relaxed">
                Our specialists coordinate with government portals, registries, and licensed stamp/notary offices to dispatch papers directly to you.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE LEXISERV */}
      <section className="py-20 md:py-28 bg-brand-charcoal/50 border-t border-white/5" id="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Block Text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
                The Trust Standard
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                An Elite Partnership Built on Precision.
              </h2>
              <p className="text-brand-gray-muted text-sm leading-relaxed">
                Traditional compliance setups are broken with massive layers of intermediaries, paper delays, and non-transparent pricing. LEXISERV bridges this gap by bringing elite corporate service levels down to affordable platforms.
              </p>
              
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-semibold text-xs tracking-wider uppercase rounded transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
                  id="why-choose-cta-btn"
                >
                  Initiate Secure Advisory
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Block Metrics list */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6" id="why-choose-points">
              
              <div className="bg-brand-dark/50 p-6 rounded-xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-white/[0.02] flex items-center justify-center text-brand-gold">
                  <Shield size={20} />
                </div>
                <h3 className="text-md font-display font-bold text-white">Transparent Process</h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  Real-time communications. Every government fee voucher and stamp cost is shared with the client. Zero markup tricks.
                </p>
              </div>

              <div className="bg-brand-dark/50 p-6 rounded-xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-white/[0.02] flex items-center justify-center text-brand-gold">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-md font-display font-bold text-white">End-to-End Service</h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  From digital signatures and state stamp procurement to physical notary coordination and courier - we govern the complete process.
                </p>
              </div>

              <div className="bg-brand-dark/50 p-6 rounded-xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-white/[0.02] flex items-center justify-center text-brand-gold">
                  <Award size={20} />
                </div>
                <h3 className="text-md font-display font-bold text-white">Accuracy & Professionalism</h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  No generic templates. Every contract and partner deed is written of-fresh based on your unique commercial specifications.
                </p>
              </div>

              <div className="bg-brand-dark/50 p-6 rounded-xl border border-white/5 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-white/[0.02] flex items-center justify-center text-brand-gold">
                  <Clock size={20} />
                </div>
                <h3 className="text-md font-display font-bold text-white">Fast Turnaround</h3>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  We leverage streamlined execution channels to complete MSME and Trademark tasks promptly following requirements clearance.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>



      {/* 6. INSIGHTS (BLOG PREVIEW) */}
      <section className="py-20 md:py-28 bg-brand-charcoal/50 border-t border-white/5" id="insights-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-16">
            <div className="text-left">
              <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
                Knowledge & Frameworks
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
                Latest Compliance Insights
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-xs font-semibold text-brand-gold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1 hover:translate-x-1 duration-200"
              id="view-all-insights-btn"
            >
              Browse Knowledge Base
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="insights-preview-grid">
            {insightsList.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="bg-brand-dark/40 rounded-xl overflow-hidden border border-white/5 hover:border-brand-gold/30 hover:bg-brand-dark/80 transition-all group flex flex-col justify-between h-full"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-[11px] text-brand-gray-muted font-mono">
                    <span className="text-brand-gold-muted border border-brand-gold/20 px-2 py-0.5 rounded bg-brand-gold/5">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>

                  <Link href={`/insights/${article.slug}`} className="group cursor-pointer">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-gold transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-brand-gray-muted text-xs leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-brand-gray-light bg-brand-dark/20">
                  <span className="text-[10px] text-brand-gray-muted">{article.publishedAt}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="text-brand-gold hover:text-brand-gold-hover flex items-center gap-0.5 transition-colors"
                  >
                    Read Guide
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 7. ABOUT SECTION (BRAND-FIRST) */}
      <section className="py-20 md:py-28" id="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs font-mono tracking-widest uppercase text-brand-gold font-bold">
                Institutional Creed
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Making Legal Documentation Simple.
              </h2>
              <p className="text-brand-gray-muted text-sm leading-relaxed">
                LEXISERV was designed from the ground up to solve a singular problem: business documentation in India is un-necessarily complex, opaque, and archaic. We believe that legal registration and compliance should not be a friction mechanism holding builders back.
              </p>
              <p className="text-brand-gray-muted text-sm leading-relaxed">
                By pairing experienced financial consultants, corporate advisors, and legal draftsmen with modern digital workflows, we manage administrative registration files with scientific accuracy, transparent pricing, and direct digital dispatch.
              </p>

              <div className="flex items-center gap-4 pt-4">
                <Link
                  href="/about"
                  className="text-xs font-bold text-brand-gold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1.5"
                  id="learn-more-about-btn"
                >
                  Our Mission & Compliance Structure
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-brand-charcoal/40 p-8 rounded-xl border border-white/5 space-y-6 relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-xl" />
              
              <h3 className="font-display text-md font-bold text-white mb-2 uppercase tracking-wide">
                Operational Creed & Anchors
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Absolute Zero-Markup Guarantee</h4>
                    <p className="text-xs text-brand-gray-muted">No shadow fees added on top of actual government state fees. Full receipts shared.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Bespoke Structural Drafting</h4>
                    <p className="text-xs text-brand-gray-muted">Every charter and agreement is customized of-fresh to matches dynamic merchant parameters.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Direct Remote Dispatch</h4>
                    <p className="text-xs text-brand-gray-muted">Secure digital downloads and authorized physical copies dispatched via speed post instantly.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 8. TESTIMONIAL AUDITED CORNER (PLACEHOLDER ONLY) */}
      <section className="py-16 bg-brand-charcoal/30 border-t border-white/5" id="testimonials">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gray-muted font-bold block">
            Audited Relationship Standard
          </span>
          <p className="text-xs text-brand-gray-muted italic max-w-2xl mx-auto leading-relaxed">
            &quot;To maintain absolute professional compliance integrity under Indian Bar guidelines and standard consulting ethics, LEXISERV prohibits fabricated reviews or paid client testimonials. We evaluate our operational performance through strict independent digital checks to secure privacy parameters.&quot;
          </p>
          <div className="w-12 h-0.5 bg-brand-gold/30 mx-auto" />
          <span className="text-[9px] text-brand-gold-muted uppercase tracking-widest font-semibold font-mono block">
            Verified Integrity Statement ● Independent Audits
          </span>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-20 md:py-28 relative overflow-hidden" id="final-cta">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[20rem] bg-brand-gold/20 rounded-full blur-[160px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Let’s Handle the Paperwork,<br />So You Can Focus on What Matters.
          </h2>
          <p className="text-brand-gray-muted text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Individuals, businesses, startups, professionals, and NRIs can rely on LEXISERV for simplified documentation and registrations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact?init=get-started"
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs tracking-wider uppercase rounded transition-all shadow-xl hover:shadow-brand-gold/20"
              id="final-get-started-btn"
            >
              Get Started Now
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-brand-gray-light font-display font-semibold text-xs tracking-wider uppercase rounded transition-all"
              id="final-contact-btn"
            >
              Contact Advisory
            </Link>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-[10px] sm:text-[11px] text-brand-gray-muted text-center font-mono uppercase tracking-wider">
            <span>✓ Secure remote execution</span>
            <span>✓ Mumbai physical base</span>
            <span>✓ Transparent pricing model</span>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
