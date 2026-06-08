"use client";

import React, { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="space-y-3" id="service-specific-faq-accordion">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className="border border-white/5 rounded-lg bg-brand-charcoal/20 overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => toggleIndex(index)}
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-display font-semibold text-xs sm:text-sm text-white hover:text-brand-gold transition-colors cursor-pointer"
              aria-expanded={isOpen}
              id={`faq-btn-${index}`}
            >
              <span>{faq.question}</span>
              <span className="text-brand-gold shrink-0">
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-gray-muted leading-relaxed border-t border-white/[0.03]">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
