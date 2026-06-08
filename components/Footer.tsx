"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Landmark, ShieldAlert, ArrowRight, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark/95 border-t border-white/5 font-sans relative overflow-hidden" id="lexiserv-footer">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-black italic text-lg tracking-widest text-brand-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                LEXISERV
              </span>
            </div>
            <p className="text-xs text-brand-gray-muted leading-relaxed max-w-sm">
              LEXISERV is an elite digital-first professional documentation and registration services platform simplifying complex compliance metrics, entity registrations, and contract drafting for startups, businesses, and global NRI client sets.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold-muted font-bold">
                India Compliance Live
              </span>
            </div>
          </div>

          {/* Core Services Menu */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Primary Practices
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/services/llp-registration" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  LLP Registration
                </Link>
              </li>
              <li>
                <Link href="/services/trademark-registration" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Trademark Protection
                </Link>
              </li>
              <li>
                <Link href="/services/contract-drafting" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Custom Contract Drafting
                </Link>
              </li>
              <li>
                <Link href="/services/fssai-registration" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  FSSAI Food Registration
                </Link>
              </li>
              <li>
                <Link href="/services/proprietorship-registration" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Proprietorship Filing
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Menu */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Sitemap & Resources
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/nri-services" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  NRI & International Clients
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Interactive Compliance Calculator
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Knowledge Base & Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Our Mission & About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-brand-gray-muted hover:text-brand-gold transition-colors block">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact Coordinates */}
          <div className="space-y-4 lg:pl-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Office Coordination
            </h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2 text-brand-gray-muted">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>Registered Address:</strong><br />
                  Dahisar East, Mumbai,<br />
                  Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-2 text-brand-gray-muted">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="mailto:advisory@lexiserv.com" className="hover:text-brand-gold transition-colors">
                  advisory@lexiserv.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-gray-muted">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="https://wa.me/918055513330" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors">
                  +91 80555 13330 (WhatsApp Support)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory Disclaimer - Critical and Elite */}
        <div className="mt-12 pt-8 border-t border-white/5 text-[11px] text-brand-gray-muted space-y-4">
          <div className="flex items-start gap-2 bg-white/[0.01] border border-white/5 p-4 rounded-lg">
            <ShieldAlert className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Regulatory Notice & Disclaimer:</strong> LEXISERV is a digital platform dedicated to professional consulting and business registration workflows. 
              <strong> We are NOT a litigation law firm</strong>, and we do not represent clients in adversarial court hearings. The communications on this platform, 
              while treated with absolute compliance safety and attorney-client style privacy, do not represent technical legal advocacy. For complex, non-transactional courtroom litigation, 
              we recommend seeking certified advocates registered with the Bar Council of India.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-[10px] text-brand-gray-muted">
            <p>© {currentYear} LEXISERV. All physical & intellectual rights reserved globally.</p>
            <div className="flex items-center gap-4">
              <span className="hover:text-brand-gold cursor-help">Terms of Use</span>
              <span>•</span>
              <span className="hover:text-brand-gold cursor-help">Privacy Policy</span>
              <span>•</span>
              <span className="text-white/30">Target Geography: India & NRIs Worldwide</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
