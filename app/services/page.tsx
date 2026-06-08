"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, ArrowUpRight, ArrowLeft, Landmark, FileCheck, ShieldAlert, BadgeHelp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SERVICES_DATA } from "@/data/services";

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Business Registration", "Intellectual Property", "Legal Documentation"];

  const filteredServices = Object.values(SERVICES_DATA).filter((service) => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.overview.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Hero Banner Header */}
      <section className="py-12 md:py-20 relative overflow-hidden" id="services-hero">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-[20%] left-[20%] w-[25rem] h-[25rem] bg-brand-gold rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
            SERVICES REGISTRY
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Our Professional Practices
          </h1>
          <p className="text-brand-gray-muted text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Choose your corporate registration, intellectual protection, or commercial drafting requirements. Our processes are 100% remote, secure, and backed by expert advisors.
          </p>
        </div>
      </section>

      {/* Interactive Controls & Services Cards */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-brand-charcoal/30 p-4 rounded-xl border border-white/5 mb-12">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-3.5 text-brand-gray-muted">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Search services (e.g., FSSAI, LLP, Rent Agreement)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-brand-dark text-brand-gray-light text-xs sm:text-sm pl-10 pr-4 py-3 rounded border border-white/5 focus:outline-none focus:border-brand-gold/50 transition-colors"
                id="services-search-input"
              />
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-1.5 min-w-fit items-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-2 text-[11px] font-medium tracking-wide rounded cursor-pointer transition-all border ${
                    activeCategory === cat
                      ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                      : "bg-brand-dark border-white/5 text-brand-gray-muted hover:text-white hover:bg-white/[0.02]"
                  }`}
                  id={`cat-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Service Cards Grid - Dynamic */}
          <AnimatePresence mode="popLayout">
            {filteredServices.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                id="services-pages-grid"
              >
                {filteredServices.map((service) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={service.slug}
                    className="bg-brand-charcoal/40 rounded-xl p-6 border border-white/5 hover:border-brand-gold/30 hover:bg-brand-charcoal/70 transition-all duration-300 flex flex-col justify-between group h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-gold-muted bg-brand-gold/5 border border-brand-gold/20 px-2.5 py-1 rounded">
                          {service.category}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                      </div>

                      <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-brand-gray-muted text-xs leading-relaxed mb-6">
                        {service.tagline}
                      </p>

                      <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                        <span className="text-[10px] font-mono text-brand-gray-muted font-bold block uppercase tracking-wider">
                          Key Deliverable Workflows:
                        </span>
                        {service.process.slice(0, 2).map((p, k) => (
                          <div key={k} className="flex items-start gap-2 text-xs text-brand-gray-light">
                            <span className="text-brand-gold text-[10px] font-bold mt-0.5">✓</span>
                            <span className="leading-tight text-brand-gray-muted"><strong className="text-white font-medium">{p.title}</strong> – {p.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                      <span className="text-[10px] text-brand-gray-muted font-bold font-mono tracking-wider uppercase">
                        Fully Digital Work
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-xs font-semibold text-brand-gold hover:text-white flex items-center gap-1 transition-colors block"
                        id={`explore-btn-${service.slug}`}
                      >
                        Explore & Initiate
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24 bg-brand-charcoal/20 rounded-xl border border-white/5"
              >
                <BadgeHelp className="w-12 h-12 text-brand-gold/40 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-white mb-1">No services found matching your criteria</h3>
                <p className="text-brand-gray-muted text-xs">Try searching a different keyword or relaxing your filter.</p>
                <div className="mt-6">
                  <button
                    onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}
                    className="px-4 py-2 bg-brand-gold text-brand-dark text-xs font-bold uppercase tracking-wider rounded"
                    id="reset-filter-btn"
                  >
                    Reset Filter
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Consultation Promo Callout */}
          <div className="mt-16 bg-gradient-to-br from-brand-charcoal to-brand-dark p-8 rounded-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-left">
              <h3 className="font-display text-xl font-bold text-white">Need a Multi-Service Custom Incorporation Package?</h3>
              <p className="text-brand-gray-muted text-xs leading-relaxed max-w-2xl">
                We design specialized dynamic setups containing Trademark protection, custom LLP structural drafting, and simultaneous MSME + FSSAI certifications for startups across Maharashtra and wider India.
              </p>
            </div>
            <Link
              href="/contact?init=package"
              className="px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-semibold text-xs tracking-wider uppercase rounded transition-colors whitespace-nowrap cursor-pointer block"
              id="request-custom-package-btn"
            >
              Request Custom Package
            </Link>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
