"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "NRI and international clients", path: "/nri-services" },
  { name: "Insights", path: "/insights" },
  { name: "About Us", path: "/about" },
  { name: "Get started", path: "/contact?init=get-started" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile nav when clicking a link (pathname changes)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 font-sans ${
        scrolled || isOpen
          ? "bg-brand-dark/95 backdrop-blur-md shadow-lg border-b border-white/5 py-4"
          : "bg-transparent py-5"
      }`}
      id="lexiserv-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Brand Title */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer" id="logo-link">
            <span className="font-display font-black italic text-xl tracking-widest text-brand-gold drop-shadow-[0_0_12px_rgba(212,175,55,0.45)] transition-opacity group-hover:opacity-90">
              LEXISERV
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`px-3 py-2 text-xs xl:text-[13px] font-medium tracking-wide rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-brand-gold bg-brand-gold/5"
                      : "text-brand-gray-light hover:text-brand-gold hover:bg-white/[0.02]"
                  }`}
                  id={`nav-item-${item.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Group: Get Started as the dynamic direct trigger */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact?init=get-started"
              className="relative px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs tracking-wider uppercase rounded transition-all shadow-md hover:shadow-brand-gold/10 flex items-center gap-1.5 cursor-pointer hover:translate-y-[-1px] active:translate-y-[0px] whitespace-nowrap"
              id="get-started-navbar-btn"
            >
              Get Started
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Mobile hamburger menu (Target >= 44px) */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/contact?init=get-started"
              className="px-3.5 py-2 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-semibold text-[11px] tracking-wider uppercase rounded whitespace-nowrap cursor-pointer"
              id="mobile-nav-get-started"
            >
              Get Started
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-md border border-white/10 text-white hover:bg-white/5 active:scale-[0.96] transition-all"
              aria-label="Toggle navigation menu"
              id="hamburger-btn"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-dark/95 backdrop-blur-md border-b border-white/10 overflow-hidden"
          >
            <div className="max-h-[calc(100vh-85px)] overflow-y-auto px-4 py-6 space-y-2 flex flex-col scrollbar-thin">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`py-3 px-4 text-sm font-semibold rounded-lg transition-all flex items-center justify-between min-h-[44px] ${
                      isActive
                        ? "text-brand-gold bg-white/[0.04] border-l-2 border-brand-gold font-bold"
                        : "text-brand-gray-light hover:text-brand-gold hover:bg-white/[0.02]"
                    }`}
                    id={`mobile-nav-item-${item.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />}
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-white/5 mt-4 flex flex-col gap-3 px-4">
                <div className="flex items-center gap-2 text-brand-gold text-[10px] uppercase font-bold tracking-widest">
                  <ShieldCheck size={12} />
                  India & NRI Compliance Hub
                </div>
                <p className="text-xs text-brand-gray-muted">
                  Professional registrations handled remotely.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 mt-2">
                  <a
                    href="https://wa.me/918055513330"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-center py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded text-xs transition-colors flex items-center justify-center gap-1"
                    id="mobile-nav-wa"
                  >
                    WhatsApp Advisory
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
