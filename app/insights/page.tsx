"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, Clock, ArrowRight, ArrowLeft, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { INSIGHTS_DATA } from "@/data/insights";

export default function InsightsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Startups", "Compliance", "Intellectual Property", "SME Growth"];

  const filteredArticles = Object.values(INSIGHTS_DATA).filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Header banner */}
      <section className="py-12 md:py-20 relative overflow-hidden" id="insights-hero">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-[10%] left-[30%] w-[30rem] h-[30rem] bg-brand-gold rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
            COMPLIANCE KNOWLEDGE HIERARCHY
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-light tracking-tight text-white">
            The LEXISERV <span className="italic font-serif text-brand-gold">Intellect</span>
          </h1>
          <p className="text-brand-gray-muted text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Analytical guides, executive summaries, and clear regulatory manuals written by corporate counselors and compliance auditors to direct your strategic growth.
          </p>
        </div>
      </section>

      {/* Main Articles Listing */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls bar */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-white/5 backdrop-blur-xl p-4 rounded-2xl border border-white/10 mb-12">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-3.5 text-brand-gray-muted">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Search articles & statutory guides..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/40 text-brand-gray-light text-xs sm:text-sm pl-10 pr-4 py-3 rounded-none border border-white/10 focus:outline-none focus:border-brand-gold/50 transition-colors"
                id="search-insights-input"
              />
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-1.5 min-w-fit items-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-[11px] font-medium tracking-widest uppercase rounded-none cursor-pointer transition-all border ${
                    activeCategory === cat
                      ? "bg-brand-gold text-black border-brand-gold font-bold"
                      : "bg-white/5 border-white/10 text-brand-gray-light hover:text-brand-gold hover:bg-white/[0.02]"
                  }`}
                  id={`insight-cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Bento grid list */}
          <AnimatePresence mode="popLayout">
            {filteredArticles.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                id="blog-list-grid"
              >
                {filteredArticles.map((article) => (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={article.slug}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-brand-gold/30 hover:bg-white/10 hover:shadow-[0_10px_35px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                    <div className="p-6 space-y-4">
                      
                      {/* Meta header */}
                      <div className="flex items-center justify-between text-[10px] sm:text-xs text-brand-gray-muted font-mono">
                        <span className="text-brand-gold-muted border border-brand-gold/20 px-2 py-0.5 rounded bg-brand-gold/5 font-semibold">
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      {/* Main link */}
                      <Link href={`/insights/${article.slug}`} className="block group cursor-pointer">
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-gold transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </Link>

                      <p className="text-brand-gray-muted text-xs leading-relaxed line-clamp-3">
                        {article.summary}
                      </p>

                    </div>

                    {/* Bottom strip */}
                    <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-brand-gray-light bg-brand-dark/25">
                      <span className="text-[10px] text-brand-gray-muted font-mono">{article.publishedAt}</span>
                      <Link
                        href={`/insights/${article.slug}`}
                        className="text-brand-gold group-hover:text-white flex items-center gap-0.5 transition-colors"
                        id={`read-guide-btn-${article.slug}`}
                      >
                        Read Guide
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>

                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24 bg-brand-charcoal/20 border border-white/5 rounded-xl"
              >
                <BookOpen className="w-12 h-12 text-brand-gold/40 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-white mb-1">No articles found</h3>
                <p className="text-brand-gray-muted text-xs">Try selecting a different filter label.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compliance digest newsletter promo */}
          <div className="mt-16 bg-white/5 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-brand-gold/25 transition-all">
            <div className="space-y-1.5 text-left">
              <span className="text-[10px] text-brand-gold font-mono font-bold tracking-widest uppercase">DIRECT COMMUNIQUE</span>
              <h3 className="font-display text-xl font-bold text-white">Subscribe to the India Compliance Bulletin</h3>
              <p className="text-brand-gray-muted text-xs leading-relaxed max-w-xl font-light">
                Get notified of critical corporate filing extensions, changes in MSME classifications, and trademark law updates directly from Dahisar East consultants. No spam. Once a month.
              </p>
            </div>
            
            <div className="flex items-center gap-2 w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter work email"
                className="bg-black/40 border border-white/10 text-brand-gray-light px-4 py-3 text-xs sm:text-sm rounded-none focus:outline-none w-full md:w-56"
                id="bulletin-subscribe-input"
              />
              <button
                onClick={() => alert("Thank you. You have been placed on our professional updates ledger.")}
                className="bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs py-3.5 px-6 rounded-none whitespace-nowrap uppercase tracking-widest cursor-pointer"
                id="newsletter-subscribe-btn"
              >
                Subscribe
              </button>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
