"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, Compass, Sparkles, Receipt, ArrowRight, ShieldCheck, RefreshCw, HelpCircle, Building, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// Database of structures comparison for Selector Tool
const STRUCTURES = {
  llp: {
    name: "Limited Liability Partnership (LLP)",
    suitability: "Highly suited for professional consultants, agencies, service providers & multi-founder setups.",
    liability: "Limited Liability. Partners personal savings & houses are 100% ring-fenced.",
    compliance: "Moderate. Requires annual MCA files, but audits are only needed if capital exceeds 25L or turnover 40L.",
    setupTime: "10-14 Business Days",
    rating: 9.5
  },
  pvt: {
    name: "Private Limited Company (Pvt Ltd)",
    suitability: "Strictly suited for technology startups, manufacturing grids, and founders aiming for venture funding.",
    liability: "Limited Liability. Shareholders liability mapped strictly to their share subscriptions.",
    compliance: "High. Compulsory audits, annual general meetings, and regular board filing updates.",
    setupTime: "12-15 Business Days",
    rating: 8.8
  },
  prop: {
    name: "Sole Proprietorship Registration",
    suitability: "Suited for independent freelancers, localized brick-and-mortar stores, and micro-agencies with single ownership.",
    liability: "Unlimited Liability. Personal assets are legally integrated with business debts.",
    compliance: "Minimal. Zero MCA filing tasks. Simple tax integration with owner's income.",
    setupTime: "3-5 Business Days",
    rating: 8.2
  },
  opc: {
    name: "One Person Company (OPC)",
    suitability: "Suited for single founders aiming for solid corporate standing without adding second partners.",
    liability: "Limited Liability. Single director enjoys absolute asset protection.",
    compliance: "High. Subject to most private limited audit criteria under MCA codes.",
    setupTime: "12-14 Business Days",
    rating: 8.0
  }
};

// Database of registrations fee mapping for Estimator Tool
const FEES_MAP = {
  "trademark-registration": {
    govFee: "₹4,500 (Individual) / ₹9,000 (Enterprise)",
    notaryFee: "₹500",
    digitalSignature: "Not Required",
    stampDuty: "₹100 (Form TM-48)",
    description: "Multi-class global search, TM-48 power of attorney prep, and examination submission."
  },
  "llp-registration": {
    govFee: "₹1,000 - ₹3,000 (Scaled on proposed Capital)",
    notaryFee: "₹800",
    digitalSignature: "₹1,500 (2 Designated Partners)",
    stampDuty: "₹500 - ₹2,000 (Based on State agreement rules)",
    description: "Includes acquisition of approved DSCs, RUN-name reserve, FiLLiP files, and partner agreements."
  },
  "msme-registration": {
    govFee: "₹0 (Zero Government Registration Fees)",
    notaryFee: "₹0",
    digitalSignature: "Not Required",
    stampDuty: "₹0",
    description: "Direct verification linkage with verified business Income Tax PAN database."
  },
  "fssai-registration": {
    govFee: "₹100/yr (Basic Registration) / ₹2,000/yr (State License)",
    notaryFee: "₹0",
    digitalSignature: "Not Required",
    stampDuty: "₹0",
    description: "Category-wise mapping of food SOP structures under FoSCoS state regulatory standards."
  },
  "proprietorship-registration": {
    govFee: "₹0 (No central MCA fee, minor state municipal fees)",
    notaryFee: "₹300",
    digitalSignature: "Not Required",
    stampDuty: "₹100 - ₹200 (Based on Local state acts)",
    description: "Includes arrangement of Shop Act License, MSME certificate, or central GST anchors."
  },
  "contract-drafting": {
    govFee: "₹0 (Non-Government Contract Services)",
    notaryFee: "₹500 (Optional)",
    digitalSignature: "Not Required",
    stampDuty: "₹100 - ₹500 (Varies based on stamp acts)",
    description: "Custom, waterproof clause compilations securing deliverables, milestones, and dispute domains."
  }
};

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<"selector" | "estimator">("selector");

  // State parameters for Selector Quiz
  const [step, setStep] = useState(1);
  const [partnerCount, setPartnerCount] = useState<"single" | "multiple">("single");
  const [liabilityTolerance, setLiabilityTolerance] = useState<"protected" | "unprotected">("protected");
  const [fundingAmbition, setFundingAmbition] = useState<"bootstrap" | "vc">("bootstrap");
  const [selectorOutput, setSelectorOutput] = useState<keyof typeof STRUCTURES | null>(null);

  // State parameters for Fee Calculator list
  const [selectedEstimatorService, setSelectedEstimatorService] = useState<keyof typeof FEES_MAP>("trademark-registration");
  const [isIndividual, setIsIndividual] = useState(true);

  // Selector Quiz Resolution Handler
  const resolveStructure = () => {
    if (partnerCount === "multiple") {
      if (fundingAmbition === "vc") {
        setSelectorOutput("pvt");
      } else {
        setSelectorOutput("llp");
      }
    } else {
      // Single founder
      if (fundingAmbition === "vc") {
        setSelectorOutput("opc");
      } else if (liabilityTolerance === "unprotected") {
        setSelectorOutput("prop");
      } else {
        setSelectorOutput("llp"); // Optimal hybrid
      }
    }
    setStep(4);
  };

  const resetSelector = () => {
    setStep(1);
    setPartnerCount("single");
    setLiabilityTolerance("protected");
    setFundingAmbition("bootstrap");
    setSelectorOutput(null);
  };

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Main Banner */}
      <section className="py-12 md:py-16 relative overflow-hidden" id="resources-banner">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute bottom-[20%] left-[20%] w-[32rem] h-[32rem] bg-brand-gold rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
            FINTECH DIAGNOSTICS HUB
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Compliance Resources &amp; Advisors
          </h1>
          <p className="text-brand-gray-muted text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Eliminate complexity. Work through our dynamic selector tools to find your corporate structure matches or estimate potential statutory fee receipts.
          </p>

          {/* Tab buttons */}
          <div className="flex justify-center pt-6">
            <div className="bg-brand-charcoal p-1 rounded-lg border border-white/5 flex items-center gap-1">
              <button
                onClick={() => setActiveTab("selector")}
                className={`px-4 sm:px-6 py-2.5 rounded text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "selector"
                    ? "bg-brand-gold text-brand-dark shadow-md"
                    : "text-brand-gray-muted hover:text-white"
                }`}
                id="tab-selector-btn"
              >
                <Compass size={14} />
                Corporate Structure Finder
              </button>
              <button
                onClick={() => setActiveTab("estimator")}
                className={`px-4 sm:px-6 py-2.5 rounded text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === "estimator"
                    ? "bg-brand-gold text-brand-dark shadow-md"
                    : "text-brand-gray-muted hover:text-white"
                }`}
                id="tab-estimator-btn"
              >
                <Calculator size={14} />
                Gov Fee &amp; Stamp Estimator
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Tools Area */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-brand-charcoal/30 rounded-2xl border border-white/5 p-6 sm:p-10 min-h-[400px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

            {/* TAB 1: CORPORATE STRUCTURE SELECTOR WIZARD */}
            {activeTab === "selector" && (
              <div id="corporate-selector-tool">
                
                {/* Step indicator */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-8">
                  <span className="text-xs font-mono text-brand-gold uppercase tracking-wider font-bold">
                    STEP {step} OF 4
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((s) => (
                      <span
                        key={s}
                        className={`w-5 h-1.5 rounded-full transition-all ${
                          step >= s ? "bg-brand-gold" : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {/* Step 1: Partner count */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        How many founding stake partners will own the entity?
                      </h3>
                      <p className="text-brand-gray-muted text-xs leading-relaxed">
                        An Indian LLP mandates at least two designated partners, while private proprietorships are exclusively single-owner.
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <button
                          onClick={() => { setPartnerCount("single"); setStep(2); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="partner-single"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            Single Founder
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            I am building operations alone and maintain unilateral operational direction.
                          </p>
                        </button>

                        <button
                          onClick={() => { setPartnerCount("multiple"); setStep(2); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="partner-multiple"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            Multi-Founder (2+ Partners)
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            We are joining resources across multiple co-founders or designated directors.
                          </p>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Liability protection */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        Do you require complete statutory personal asset shielding?
                      </h3>
                      <p className="text-brand-gray-muted text-xs leading-relaxed">
                        Sole proprietorships expose personal assets (saving, houses) to business claims. LLPs and Pvt Ltd structures restrict liability to company capital commitments.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <button
                          onClick={() => { setLiabilityTolerance("protected"); setStep(3); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="liability-protected"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            Yes, Liability Safeguarding Required
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            I want personal safety. The business debts must remain isolated under a separate legal concept.
                          </p>
                        </button>

                        <button
                          onClick={() => { setLiabilityTolerance("unprotected"); setStep(3); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="liability-unprotected"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            No, Asset Isolation Not Crucial
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            Minimal regulatory overhead is my absolute priority. I am comfortable linking assets to launch fast.
                          </p>
                        </button>
                      </div>

                      <button
                        onClick={() => setStep(1)}
                        className="text-xs text-brand-gray-muted hover:text-white transition-colors cursor-pointer"
                        id="back-step-1"
                      >
                        ← Back to previous question
                      </button>
                    </motion.div>
                  )}

                  {/* Step 3: Funding and capital split */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      className="space-y-6"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        Are you aiming to raise venture equity funding (VC/Angel)?
                      </h3>
                      <p className="text-brand-gray-muted text-xs leading-relaxed">
                        Institutional venture capital grids legally demand private limited company structures to support share issuances and vesting deeds.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <button
                          onClick={() => { setFundingAmbition("vc"); resolveStructure(); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="funding-vc"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            Yes, Venture Equity Scaling
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            We have immediate or medium-term plans to issue equity options or pitch to VC networks.
                          </p>
                        </button>

                        <button
                          onClick={() => { setFundingAmbition("bootstrap"); resolveStructure(); }}
                          className="bg-brand-dark/50 border border-white/5 p-6 rounded-xl text-left hover:border-brand-gold/40 transition-colors cursor-pointer group"
                          id="funding-bootstrap"
                        >
                          <h4 className="font-semibold text-white group-hover:text-brand-gold transition-colors text-sm sm:text-base">
                            No, Bootstrapped or Service Cashflow
                          </h4>
                          <p className="text-brand-gray-muted text-xs mt-1">
                            We run operations from sales revenues, consultant invoices, or bank credit facilities.
                          </p>
                        </button>
                      </div>

                      <button
                        onClick={() => setStep(2)}
                        className="text-xs text-brand-gray-muted hover:text-white transition-colors cursor-pointer"
                        id="back-step-2"
                      >
                        ← Back to previous question
                      </button>
                    </motion.div>
                  )}

                  {/* Step 4: Resolution Output display */}
                  {step === 4 && selectorOutput && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6"
                    >
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-brand-gold/10 text-brand-gold text-[10px] font-mono uppercase font-bold tracking-wider">
                        ★ PREFERABLE AUDIT MATCH
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                        Our Recommendation: {STRUCTURES[selectorOutput].name}
                      </h3>

                      <div className="bg-brand-dark/50 p-6 rounded-xl border border-white/5 space-y-4">
                        <p className="text-xs sm:text-sm text-brand-gray-light leading-relaxed">
                          {STRUCTURES[selectorOutput].suitability}
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs border-t border-white/5">
                          <div>
                            <strong className="text-brand-gold block mb-0.5">Asset Liability Shield:</strong>
                            <span className="text-brand-gray-muted">{STRUCTURES[selectorOutput].liability}</span>
                          </div>
                          <div>
                            <strong className="text-brand-gold block mb-0.5">Audit Compliance Level:</strong>
                            <span className="text-brand-gray-muted">{STRUCTURES[selectorOutput].compliance}</span>
                          </div>
                          <div>
                            <strong className="text-brand-gold block mb-0.5">Setup Horizon:</strong>
                            <span className="text-brand-gray-light font-medium">{STRUCTURES[selectorOutput].setupTime}</span>
                          </div>
                          <div>
                            <strong className="text-brand-gold block mb-0.5">LEXISERV Product Rating:</strong>
                            <span className="text-brand-gray-light font-bold text-sm">{STRUCTURES[selectorOutput].rating} / 10.0</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <Link
                          href={`/services/${selectorOutput === "llp" ? "llp-registration" : selectorOutput === "prop" ? "proprietorship-registration" : "llp-registration"}`}
                          className="px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-semibold text-xs tracking-wider uppercase rounded text-center transition-all flex h-fit items-center justify-center gap-1.5"
                          id="matched-service-redirect"
                        >
                          Explore Registration Service
                          <ArrowRight size={13} />
                        </Link>
                        <button
                          onClick={resetSelector}
                          className="px-5 py-3 bg-white/5 text-brand-gray-light hover:bg-white/10 text-xs tracking-wider uppercase rounded transition-all cursor-pointer flex h-fit items-center justify-center gap-1.5 border border-white/5"
                          id="reset-finder"
                        >
                          <RefreshCw size={12} />
                          Restart Diagnostic
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* TAB 2: COMPLIANCE FEE ESTIMATOR */}
            {activeTab === "estimator" && (
              <div id="fee-estimator-tool" className="space-y-6">
                
                <div className="space-y-1.5 text-left mb-6">
                  <h3 className="font-display text-lg font-bold text-white">Dynamic Indian Registration Fee Estimator</h3>
                  <p className="text-brand-gray-muted text-xs leading-relaxed">
                    Choose an operating sector to dynamically inspect government desk charges, notary validation splits, and handling scopes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Parameter Inputs */}
                  <div className="md:col-span-5 space-y-4 text-left">
                    
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-muted mb-2">
                        Target Operation:
                      </label>
                      <select
                        value={selectedEstimatorService}
                        onChange={(e) => setSelectedEstimatorService(e.target.value as keyof typeof FEES_MAP)}
                        className="w-full bg-brand-dark text-brand-gray-light border border-white/5 p-3 rounded text-xs leading-normal focus:outline-none focus:border-brand-gold"
                        id="estimator-service-select"
                      >
                        <option value="llp-registration">LLP Incorporation (MCA)</option>
                        <option value="trademark-registration">Trademark Filing (IPO)</option>
                        <option value="msme-registration">MSME Registration (Udyam)</option>
                        <option value="fssai-registration">FSSAI Food License (FoSCoS)</option>
                        <option value="proprietorship-registration">Sole Proprietorship</option>
                        <option value="contract-drafting">Bespoke Contract drafting</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-muted mb-2">
                        Applicant Class:
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setIsIndividual(true)}
                          className={`py-2 px-3 text-xs font-medium rounded transition-all cursor-pointer border ${
                            isIndividual
                              ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                              : "bg-brand-dark border-white/5 text-brand-gray-muted hover:text-white"
                          }`}
                          id="class-ind"
                        >
                          Individual / Proprietor
                        </button>
                        <button
                          onClick={() => setIsIndividual(false)}
                          className={`py-2 px-3 text-xs font-medium rounded transition-all cursor-pointer border ${
                            !isIndividual
                              ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                              : "bg-brand-dark border-white/5 text-brand-gray-muted hover:text-white"
                          }`}
                          id="class-corp"
                        >
                          Corporate Entity
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Right Dynamic Receipt */}
                  <div className="md:col-span-7 bg-brand-dark/50 rounded-xl p-5 border border-white/5 space-y-5 text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 font-mono text-[9px] bg-brand-gold/10 text-brand-gold tracking-widest rounded-bl select-none">
                      LEDGER AUDITED
                    </div>
                    
                    <div className="flex gap-1.5 items-center pb-3 border-b border-white/5">
                      <Receipt size={16} className="text-brand-gold" />
                      <span className="font-display font-semibold text-xs uppercase tracking-wider text-white">Estimated Receipt breakdown</span>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-brand-gray-muted">Government Registry Portal Fees:</span>
                        <span className="text-white font-medium text-right font-mono">
                          {selectedEstimatorService === "trademark-registration" && !isIndividual ? "₹9,000" : FEES_MAP[selectedEstimatorService].govFee}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-brand-gray-muted">Digital Signature (DSC) Cost:</span>
                        <span className="text-white font-medium text-right font-mono">
                          {FEES_MAP[selectedEstimatorService].digitalSignature}
                        </span>
                      </div>

                      <div className="flex justify-between items-start gap-4">
                        <span className="text-brand-gray-muted">Stamp Paper Duty Estimation:</span>
                        <span className="text-white font-medium text-right font-mono">
                          {FEES_MAP[selectedEstimatorService].stampDuty}
                        </span>
                      </div>

                      <div className="flex justify-between items-start gap-4">
                        <span className="text-brand-gray-muted">State Notary Validation Fees:</span>
                        <span className="text-white font-medium text-right font-mono">
                          {FEES_MAP[selectedEstimatorService].notaryFee}
                        </span>
                      </div>

                      <div className="pt-3 border-t border-white/5 space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold-muted block font-bold">
                          Handling Scope Included:
                        </span>
                        <p className="text-[11.5px] text-brand-gray-muted leading-relaxed">
                          {FEES_MAP[selectedEstimatorService].description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/services/${selectedEstimatorService}`}
                        className="text-brand-gold hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                        id="estimator-learn-more-btn"
                      >
                        Launch Setup
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                  </div>

                </div>

              </div>
            )}

          </div>

          {/* Secure Guarantee Callout */}
          <div className="mt-12 text-center max-w-xl mx-auto flex items-center justify-center gap-2 text-brand-gray-muted text-xs bg-brand-charcoal/20 py-3 px-5 rounded-lg border border-white/5">
            <ShieldCheck size={16} className="text-brand-gold shrink-0" />
            <span>LEXISERV guarantees standard transparency. Government costs are billed on real-time receipts.</span>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
