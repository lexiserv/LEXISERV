"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show inviting tooltip after 3 seconds for conversion optimization
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 font-sans select-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="relative max-w-xs glass-panel text-brand-gray-light p-4 rounded-xl shadow-2xl border border-brand-gold/30 text-sm"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-brand-gray-muted hover:text-white transition-colors"
              id="close-wa-tooltip"
              aria-label="Close"
            >
              <X size={14} />
            </button>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <p className="font-semibold text-brand-gold">LEXISERV Advisory</p>
            </div>
            <p className="text-xs text-brand-gray-muted leading-relaxed">
              Connect immediately under safe end-to-end encryption. Let&apos;s simplify your documentation.
            </p>
            <div className="mt-2.5 flex justify-end">
              <a
                href="https://wa.me/918055513330"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold px-3 py-1.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark transition-all rounded"
                id="wa-tooltip-btn"
              >
                Chat via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/918055513330"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-colors cursor-pointer relative group border border-emerald-400/20"
        id="floating-wa-btn"
      >
        <MessageSquare className="w-7 h-7" />
        <span className="absolute right-16 px-2.5 py-1 text-xs font-medium bg-brand-dark text-brand-gray-light rounded border border-brand-gray-border whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Connect immediately
        </span>
      </motion.a>
    </div>
  );
}
