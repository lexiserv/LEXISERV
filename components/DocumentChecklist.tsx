"use client";

import React, { useState } from "react";
import { Check, ClipboardList, RotateCcw, AlertTriangle, FileCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

interface ChecklistItem {
  id: string;
  name: string;
  desc: string;
}

interface ServiceChecklist {
  title: string;
  category: string;
  docs: ChecklistItem[];
  tips: string;
}

const CHECKLISTS_DATA: Record<string, ServiceChecklist> = {
  "trademark-registration": {
    title: "Trademark Registration",
    category: "Intellectual Property",
    docs: [
      { id: "tm-1", name: "High-Resolution Brand Logo/Artwork", desc: "Digital logo file in clear JPG, PNG, or vector format." },
      { id: "tm-2", name: "Form TM-48 (Power of Attorney)", desc: "Signed authorization allowing us to file on your behalf." },
      { id: "tm-3", name: "Applicant Identity Proof", desc: "PAN Card / Aadhaar / Incorporation certificate of the entity." },
      { id: "tm-4", name: "User Affidavit", desc: "Required only if you are claiming brand usage prior to filing date in India." },
      { id: "tm-5", name: "MSME/Udyam Certificate", desc: "Highly recommended to claim a 50% discount on official government fees." }
    ],
    tips: "Always perform a comprehensive trademark search before filing to avoid objection letters from the Ministry of Commerce."
  },
  "llp-registration": {
    title: "LLP Registration",
    category: "Business Registration",
    docs: [
      { id: "llp-1", name: "Partner's PAN & Aadhaar Cards", desc: "Self-attested identity proof copies for all proposed designated partners." },
      { id: "llp-2", name: "Recent Passport Photographs", desc: "Recent color photographs with clear light backgrounds." },
      { id: "llp-3", name: "Registered Office Address Proof", desc: "Electricity bill, gas receipt, or telephone bill dated within 2 months." },
      { id: "llp-4", name: "Landlord's No-Objection Certificate", desc: "Signed NOC from the owner of the workspace address." },
      { id: "llp-5", name: "Digital Signature Certificates (DSC)", desc: "Mandatory for digital filing. (We facilitate this process online.)" }
    ],
    tips: "Make sure that the proposed name doesn't closely resemble any trademark or existing company registered with the MCA."
  },
  "msme-registration": {
    title: "MSME / Udyam Registration",
    category: "Business Registration",
    docs: [
      { id: "msme-1", name: "Aadhaar Card of the Proprietor/Partner", desc: "Must be directly linked with a functional, active mobile number." },
      { id: "msme-2", name: "PAN Card of the Enterprise/Individual", desc: "For proprietor, personal PAN is sufficient. Otherwise, company PAN." },
      { id: "msme-3", name: "GSTIN (If Applicable)", desc: "Goods and Services Tax ID if your yearly trade threshold requires it." },
      { id: "msme-4", name: "Bank Account Details & IFSC Code", desc: "Active business/personal bank coordinates for government record." }
    ],
    tips: "MSME registration is completely paperless and provides lifetime validity. No renewals are necessary."
  },
  "rental-lease-agreements": {
    title: "Rental & Lease Agreements",
    category: "Legal Documentation",
    docs: [
      { id: "rental-1", name: "Landlord & Tenant Identity Proofs", desc: "Aadhaar cards and PAN credentials of both entering parties." },
      { id: "rental-2", name: "Property Ownership Proof", desc: "Recent property tax receipt, electricity bill, or Index-II certificate." },
      { id: "rental-3", name: "Two Independent Witness Details", desc: "Valid government identity papers of two independent observers." },
      { id: "rental-4", name: "Rent & Deposit Commercial Terms", desc: "Mutual sheet detailing lock-in period, rent frequency, and deposit amounts." }
    ],
    tips: "Lease terms exceeding 11 months should always be formally stamp-registered to be legally admissible in municipal courts."
  },
  "partnership-deed": {
    title: "Partnership Deeds",
    category: "Legal Documentation",
    docs: [
      { id: "part-1", name: "PAN & Aadhaar of All Partners", desc: "Clean self-attested digital copies of individual credentials." },
      { id: "part-2", name: "Business Location Address Proof", desc: "Local utility bill or commercial lease deed document." },
      { id: "part-3", name: "Capital Contribution Manifest", desc: "Defined list of capital allocation percentages for each builder." },
      { id: "part-4", name: "Operational Covenants Draft", desc: "Agreed terms regarding profit/loss sharing ratios and operational roles." }
    ],
    tips: "Ensure all partners sign with wet signatures on physical non-judicial stamp papers in accordance with your local state duty laws."
  },
  "board-resolutions": {
    title: "Board Resolutions",
    category: "Legal Documentation",
    docs: [
      { id: "br-1", name: "Company Incorporation Certificate", desc: "Valid corporate identification proof under MCA records." },
      { id: "br-2", name: "Proposed Agenda and Resolution Draft", desc: "Detailed note on actions needing approval (e.g., bank opening, director shift)." },
      { id: "br-3", name: "Director Identity & Attendance List", desc: "DIN coordinates and names of directors present at the assembly." }
    ],
    tips: "All official board resolutions must be printed on the company letterhead and signed by the authorised chairperson."
  },
  "power-of-attorney": {
    title: "Power of Attorney (PoA)",
    category: "Legal Documentation",
    docs: [
      { id: "poa-1", name: "Principal Grantor ID Proof", desc: "Aadhaar, PAN, or Passport of the person authorizing the powers." },
      { id: "poa-2", name: "Attorney Representative ID Proof", desc: "Identity credentials of the trusted representative." },
      { id: "poa-3", name: "Explicit List of Delegated Powers", desc: "Clear legal drafting of exact transactions, assets, or representation limits." },
      { id: "poa-4", name: "Specific Property Details (If Applicable)", desc: "Registry records, sale agreement draft, or title records of the asset." }
    ],
    tips: "If you are an NRI granting physical Power of Attorney for property in Mumbai, the deed must be notarized, stamped, and adjudicated carefully."
  },
  "affidavits-declarations": {
    title: "Affidavits & Declarations",
    category: "Legal Documentation",
    docs: [
      { id: "aff-1", name: "Declarant Identification", desc: "Aadhaar Card, local address coordinates, and PAN details of the declarant." },
      { id: "aff-2", name: "Draft Statement of Facts", desc: "Detailed personal declaration representing raw, true facts." },
      { id: "aff-3", name: "Applicable Stamp Paper Rate", desc: "Verification of regional non-judicial stamp value (e.g., Rs. 100 or Rs. 500)." }
    ],
    tips: "Knowingly executing a false declaration on a notarized affidavit stands as an absolute punishable offense under the Indian Penal Code."
  },
  "document-review-due-diligence": {
    title: "Document Review & Due Diligence",
    category: "Legal Documentation",
    docs: [
      { id: "dd-1", name: "Unsigned Master Draft / Agreement", desc: "The electronic file requiring legal evaluation, review, or feedback." },
      { id: "dd-2", name: "Commercial & Background Context", desc: "Short narrative summarizing transactional goals or business targets." },
      { id: "dd-3", name: "Supporting Correspondence", desc: "Emails or secondary sheets explaining negotiated points or conditions." }
    ],
    tips: "Submitting the Word format (.docx) is highly recommended so that tracked changes and feedback can be added directly."
  }
};

export default function DocumentChecklist() {
  const [selectedService, setSelectedService] = useState<string>("trademark-registration");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const currentChecklist = CHECKLISTS_DATA[selectedService];
  const totalDocsCount = currentChecklist?.docs.length || 0;
  
  // Calculate completed count
  const completedDocsCount = currentChecklist?.docs.filter(
    (doc) => checkedDocs[doc.id]
  ).length || 0;

  const percentComplete = totalDocsCount > 0 
    ? Math.round((completedDocsCount / totalDocsCount) * 100) 
    : 0;

  const handleToggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };

  const handleResetChecklist = () => {
    const updatedChecked = { ...checkedDocs };
    currentChecklist.docs.forEach((doc) => {
      updatedChecked[doc.id] = false;
    });
    setCheckedDocs(updatedChecked);
  };

  return (
    <div className="bg-brand-charcoal/40 rounded-2xl border border-white/5 p-6 md:p-8 relative overflow-hidden" id="compliance-checklist-container">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-[90px] -mr-16 -mt-16 pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Left Column: Select and Progress */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 text-left">
            <span className="text-[10px] text-brand-gold font-mono tracking-widest uppercase font-bold">
              KNOWLEDGE CHECKPOINT
            </span>
            <h3 className="font-display text-2xl font-bold text-white">
              Dynamic Document Checklist
            </h3>
            <p className="text-brand-gray-muted text-xs leading-relaxed">
              Verify your preparation readiness before submitting application records. Choose a practicing service below and check off files you have on hand.
            </p>
          </div>

          {/* Select dropdown container */}
          <div className="space-y-1.5 text-left">
            <label htmlFor="checklist-service-select" className="text-[10px] text-brand-gold-muted font-mono uppercase tracking-wider block font-semibold">
              Select Practice Area
            </label>
            <select
              id="checklist-service-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              suppressHydrationWarning
              className="w-full bg-brand-dark/90 border border-white/10 text-brand-gray-light text-xs py-3 px-4 rounded focus:outline-none focus:border-brand-gold transition-colors font-sans cursor-pointer h-11"
            >
              {Object.entries(CHECKLISTS_DATA).map(([slug, data]) => (
                <option key={slug} value={slug} className="bg-brand-charcoal text-brand-gray-light">
                  {data.title} ({data.category})
                </option>
              ))}
            </select>
          </div>

          {/* Graphical Progress indicator */}
          <div className="bg-brand-dark/50 border border-white/5 p-4 rounded-xl space-y-3.5 text-left">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-brand-gray-muted uppercase">Document Ready Level</span>
              <span className="text-brand-gold font-bold">{completedDocsCount} of {totalDocsCount} ({percentComplete}%)</span>
            </div>
            
            {/* ProgressBar */}
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-gold-muted to-brand-gold"
                initial={{ width: 0 }}
                animate={{ width: `${percentComplete}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            <p className="text-[10px] text-brand-gray-muted leading-relaxed">
              {percentComplete === 100 
                ? "Excellent! You are 100% prepared to submit. Tap 'Initiate Consultation' below to share."
                : "Toggle individual checklists to match standard documentation requirements."}
            </p>
          </div>

          {/* Control Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={`/contact?init=get-started&service=${selectedService}`}
              className="flex-1 px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs tracking-wider uppercase rounded transition-all text-center flex items-center justify-center gap-1.5"
              id="checklist-initiate-btn"
            >
              Initiate Registration
              <ArrowRight size={13} />
            </Link>
            <button
              onClick={handleResetChecklist}
              disabled={completedDocsCount === 0}
              className="px-4 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-brand-gray-light text-xs font-semibold rounded transition-all flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:pointer-events-none"
              id="checklist-reset-btn"
            >
              <RotateCcw size={13} />
              Reset Checked
            </button>
          </div>
        </div>

        {/* Right Column: Checkable List Items */}
        <div className="lg:col-span-7 bg-brand-dark/40 border border-white/5 rounded-xl p-5 md:p-6 text-left flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-[11px] font-mono text-brand-gold-muted uppercase tracking-wider">
                {currentChecklist.title} Checklist
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-brand-gray-muted">
                <ClipboardList size={11} className="text-brand-gold" />
                Dahisar East statutory standards
              </span>
            </div>

            <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  {currentChecklist.docs.map((doc) => {
                    const isChecked = !!checkedDocs[doc.id];
                    return (
                      <div
                        key={doc.id}
                        onClick={() => handleToggleDoc(doc.id)}
                        className={`p-3 rounded-lg border transition-all flex items-start gap-3.5 cursor-pointer select-none ${
                          isChecked 
                            ? "bg-brand-gold/5 border-brand-gold/30" 
                            : "bg-brand-charcoal/20 border-white/5 hover:border-white/10 hover:bg-brand-charcoal/40"
                        }`}
                        id={`checklist-item-${doc.id}`}
                      >
                        <div className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center shrink-0 transition-all ${
                          isChecked 
                            ? "bg-brand-gold border-brand-gold text-brand-dark" 
                            : "border-white/20 text-transparent"
                        }`}>
                          <Check size={11} strokeWidth={3} />
                        </div>
                        
                        <div className="space-y-0.5">
                          <h4 className={`text-xs font-semibold leading-tight ${isChecked ? "text-brand-gold line-through" : "text-white"}`}>
                            {doc.name}
                          </h4>
                          <p className="text-[10.5px] text-brand-gray-muted leading-relaxed">
                            {doc.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Expert Tip Footer */}
          <div className="mt-6 pt-4 border-t border-white/5 flex gap-2.5 items-start bg-brand-gold/[0.02] border border-brand-gold/10 p-3 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono text-brand-gold font-bold uppercase tracking-wider block">LEGAL COMPLIANCE PRO-TIP</span>
              <p className="text-[10px] text-brand-gray-muted leading-normal">
                {currentChecklist.tips}
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
