"use client";

import React, { useState, useEffect } from "react";
import { Send, CheckCircle, ArrowRight, MessageSquare, ShieldCheck, Mail, Phone, User, Landmark, Settings, X, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES_DATA } from "@/data/services";

interface LeadFormProps {
  initialServiceSlug?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export default function LeadForm({ initialServiceSlug = "", onSuccess, compact = false }: LeadFormProps) {
  const [selectedService, setSelectedService] = useState(
    initialServiceSlug ? SERVICES_DATA[initialServiceSlug]?.title || initialServiceSlug : "trademark-registration"
  );
  const [clientType, setClientType] = useState<"Individual" | "Business" | "NRI">("Individual");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Admin configuration state
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [appsScriptUrl, setAppsScriptUrl] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("NEXT_PUBLIC_APPS_SCRIPT_URL") || "";
    }
    return "";
  });
  const [gaId, setGaId] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("NEXT_PUBLIC_GA_ID") || "";
    }
    return "";
  });
  const [copiedScript, setCopiedScript] = useState(false);

  // Anti-bot defensive state
  const [honeypot, setHoneypot] = useState("");
  const [formLoadTime] = useState<number>(() => Date.now());
  const [mathChallenge, setMathChallenge] = useState<{ q: string; ans: number } | null>(() => {
    const num1 = Math.floor(Math.random() * 8) + 2; // 2 to 9
    const num2 = Math.floor(Math.random() * 8) + 2; // 2 to 9
    return {
      q: `${num1} + ${num2}`,
      ans: num1 + num2
    };
  });
  const [mathUserAnswer, setMathUserAnswer] = useState("");

  const generateNewMathChallenge = () => {
    const num1 = Math.floor(Math.random() * 8) + 2; // 2 to 9
    const num2 = Math.floor(Math.random() * 8) + 2; // 2 to 9
    setMathChallenge({
      q: `${num1} + ${num2}`,
      ans: num1 + num2
    });
    setMathUserAnswer("");
  };

  const handleSaveConfig = (urlToSave: string, trackingIdToSave: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("NEXT_PUBLIC_APPS_SCRIPT_URL", urlToSave.trim());
      localStorage.setItem("NEXT_PUBLIC_GA_ID", trackingIdToSave.trim());
      setAppsScriptUrl(urlToSave.trim());
      setGaId(trackingIdToSave.trim());
      alert("Success: All settings saved successfully! Reload the page for changes to take full effect.");
      setShowSetupModal(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Silent Honeypot verification (generic automated scraper bots fill this out)
    if (honeypot) {
      console.log("Honeypot triggered (spam bot detected). Processed silently.");
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
      return;
    }

    // 2. Form submission velocity filter (bots execute within milliseconds)
    const formDuration = (Date.now() - formLoadTime) / 1000;
    if (formDuration < 2.5) {
      alert("Verification filter: Form submitted too quickly. Please review information.");
      return;
    }

    // 3. Dynamic human math puzzle verification
    if (mathChallenge && parseInt(mathUserAnswer.trim(), 10) !== mathChallenge.ans) {
      alert("Incorrect math verification answer. Please solve the simple calculation.");
      return;
    }

    if (!name || !email || !phone) {
      alert("Please enter Name, Email and Phone details.");
      return;
    }

    setLoading(true);

    try {
      const savedUrl = typeof window !== "undefined" ? localStorage.getItem("NEXT_PUBLIC_APPS_SCRIPT_URL") : null;
      const url = savedUrl || process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;

      if (!url || url === "YOUR_APPS_SCRIPT_WEB_APP_URL_HERE") {
        console.log("No Google Apps Script URL detected. Falling back to active test simulation.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } else {
        // Submit directly to Google Apps Script Web App
        await fetch(url, {
          method: "POST",
          mode: "no-cors", // Crucial: standard cross-origin script redirects must bypass CORS
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            name,
            email,
            phone,
            clientType,
            service: selectedService,
            notes,
          }),
        });
      }

      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Enquiry submission system error:", err);
      // Fail gracefully so users are never blocked in custom environments
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
    }
  };


  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 rounded-2xl border-brand-gold/40 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-gold via-white to-brand-gold" />
        <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mx-auto mb-6 border border-brand-gold/30">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-semibold mb-3 text-white">We Received Your Request</h3>
        <p className="text-brand-gray-muted text-sm max-w-md mx-auto mb-6 leading-relaxed">
          Our specialized team is already evaluating your requirements. A LEXISERV compliance consultant will reach out via <span className="text-brand-gold">email ({email})</span> or call/WhatsApp to discuss your case details.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={`https://wa.me/918055513330?text=Hi%20LEXISERV,%20I%20just%20submitted%20the%20advisory%20form%20for%20${encodeURIComponent(selectedService)}.%20Can%20we%20discuss?`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md"
            id="wa-speedup-btn"
          >
            <MessageSquare className="w-4 h-4" />
            Accelerate via WhatsApp
          </a>
          <button
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setNotes("");
              generateNewMathChallenge();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-white/5 hover:bg-white/10 text-brand-gray-light rounded text-sm transition-all"
            id="new-enquiry-btn"
          >
            New Enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`glass-panel rounded-2xl border-white/5 relative overflow-hidden ${compact ? "p-6" : "p-8 md:p-10"}`}
      id="lexiserv-lead-form"
    >
      <div className="absolute top-0 inset-x-0 h-0.5 bg-brand-gold/20" />
      
      {!compact && (
        <div className="mb-6">
          <div className="flex items-center gap-2 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            Strict Data Confidentiality Guaranteed
          </div>
          <h3 className="font-display text-2xl font-semibold text-white tracking-tight">Initiate Free Advisory Session</h3>
          <p className="text-brand-gray-muted text-xs mt-1">
            Zero commitment. Describe your project setup and receive customized professional direction.
          </p>
        </div>
      )}

      {/* Client Type Selector */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {(["Individual", "Business", "NRI"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setClientType(type)}
            className={`py-2 px-3 text-xs font-medium rounded transition-all cursor-pointer border ${
              clientType === type
                ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                : "bg-white/[0.02] border-white/5 text-brand-gray-muted hover:text-white hover:bg-white/[0.05]"
            }`}
            id={`client-type-${type.toLowerCase()}`}
          >
            {type === "NRI" ? "NRI / Global" : type}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-medium text-brand-gray-muted mb-1.5 uppercase tracking-wider">
            Consultee Name
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-brand-gray-muted">
              <User size={15} />
            </span>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Deshmukh"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-brand-dark/60 text-brand-gray-light pl-9 pr-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors"
              id="lead-name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-medium text-brand-gray-muted mb-1.5 uppercase tracking-wider">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-brand-gray-muted">
              <Mail size={15} />
            </span>
            <input
              type="email"
              required
              placeholder="e.g. corporate@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-brand-dark/60 text-brand-gray-light pl-9 pr-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors"
              id="lead-email"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-medium text-brand-gray-muted mb-1.5 uppercase tracking-wider">
            Contact / WhatsApp Number
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-brand-gray-muted">
              <Phone size={15} />
            </span>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-brand-dark/60 text-brand-gray-light pl-9 pr-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors"
              id="lead-phone"
            />
          </div>
        </div>

        {/* Select Target Service */}
        <div>
          <label className="block text-xs font-medium text-brand-gray-muted mb-1.5 uppercase tracking-wider">
            Requested Services
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-brand-gray-muted">
              <Landmark size={15} />
            </span>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-brand-dark/60 text-brand-gray-light pl-9 pr-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors appearance-none cursor-pointer"
              id="lead-service"
            >
              <optgroup label="Core Business Setup" className="bg-brand-charcoal text-white">
                <option value="LLP Registration">LLP Registration</option>
                <option value="Proprietorship Registration">Proprietorship Registration</option>
                <option value="MSME Registration">MSME Udyam Registration</option>
              </optgroup>
              <optgroup label="Intellectual Property" className="bg-brand-charcoal text-white">
                <option value="Trademark Registration">Trademark Registration</option>
                <option value="Copyright Registration">Copyright Registration</option>
              </optgroup>
              <optgroup label="Food Safety Standards" className="bg-brand-charcoal text-white">
                <option value="FSSAI Registration">FSSAI Registration & License</option>
              </optgroup>
              <optgroup label="Documentation & Agreements" className="bg-brand-charcoal text-white">
                <option value="Contract Drafting">Contract Drafting & Reviews</option>
                <option value="Legal Documentation">General Business Policies</option>
                <option value="Rent Agreements">Rent Agreements Leases</option>
                <option value="Affidavits & Notarization Support">Affidavits & Notary Support</option>
              </optgroup>
              <optgroup label="Others" className="bg-brand-charcoal text-white">
                <option value="NRI Documentation Support">NRI Global Advisory</option>
                <option value="Other Consulting">Other Corporate Consultation</option>
              </optgroup>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-brand-gray-muted mb-1.5 uppercase tracking-wider">
            Brief Setup/Description (Optional)
          </label>
          <textarea
            placeholder={
              clientType === "NRI"
                ? "Describe your NRI documentation, property or municipal support tasks in India..."
                : "What parameters are important to your business registration or contracts?"
            }
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-brand-dark/60 text-brand-gray-light px-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors resize-none"
            id="lead-notes"
          />
        </div>

        {/* Math verification puzzle (Advanced Anti-Bot Defense) */}
        {mathChallenge && (
          <div className="pt-2 animate-fade-in" id="anti-bot-math-wrapper">
            <label className="block text-xs font-medium text-brand-gold mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
              <span>🔒 Security Verification Challenge</span>
            </label>
            <div className="flex gap-2 items-center">
              <span className="text-sm font-semibold bg-white/[0.04] px-4 py-3 rounded border border-white/5 text-brand-gold font-mono min-w-[70px] text-center select-none">
                {mathChallenge.q} =
              </span>
              <input
                type="number"
                required
                placeholder="Submit your answer to unlock form..."
                value={mathUserAnswer}
                onChange={(e) => setMathUserAnswer(e.target.value)}
                className="w-full bg-brand-dark/60 text-brand-gray-light px-4 py-3 text-sm rounded border border-white/5 focus:outline-none focus:border-brand-gold/60 transition-colors font-mono"
                id="lead-math-auth"
              />
            </div>
            <p className="text-[10px] text-brand-gray-muted mt-1 leading-normal">
              Resolves dynamic target-bot crawler submissions. Solve this basic addition puzzle to proceed.
            </p>
          </div>
        )}
      </div>

      {/* Honeypot field (fully human-invisible, triggers silent discard for automatic bot crawls) */}
      <div className="absolute overflow-hidden -top-[1000px] -left-[1000px] h-0 w-0 opacity-0 pointer-events-none">
        <label htmlFor="user_website_sec_v3">Website</label>
        <input
          id="user_website_sec_v3"
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Button Dispatch */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-6 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-semibold py-3.5 px-6 rounded text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.98] disabled:opacity-50"
        id="submit-lead-btn"
      >
        {loading ? (
          <span className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            Submit Secure Enquiry
            <Send size={15} />
          </>
        )}
      </button>

      <div className="mt-4 flex flex-col items-center justify-center gap-2">
        <p className="text-center text-[10px] text-brand-gray-muted flex items-center justify-center gap-1">
          <span>●</span> Backed by verified professional consultants <span>●</span> Safe data channels
        </p>
        <button
          type="button"
          onClick={() => setShowSetupModal(true)}
          className="text-[10px] text-brand-gold hover:text-brand-gold-hover transition-colors font-mono uppercase bg-white/[0.02] border border-white/5 hover:border-brand-gold/20 px-3 py-1.5 rounded flex items-center gap-1.5 cursor-pointer mt-1"
          id="toggle-integrations-btn"
        >
          <Settings size={11} className="animate-spin-slow" />
          Admin Setup: Connect Sheets & Email
        </button>
      </div>

      {/* Google Apps Script Modal Overlay */}
      <AnimatePresence>
        {showSetupModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto bg-brand-dark/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-brand-charcoal border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl my-8 text-left"
              id="admin-setup-modal"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowSetupModal(false)}
                className="absolute top-4 right-4 p-2 text-brand-gray-muted hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer"
                aria-label="Close configuration panel"
                id="close-setup-modal"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-5">
                <div className="p-2 bg-brand-gold/10 text-brand-gold rounded-lg">
                  <Settings size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">Google Sheets & Email Setup Panel</h3>
                  <p className="text-xs text-brand-gray-muted">No-coding setup for new founders to store leads & receive instant emails</p>
                </div>
              </div>

              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin">
                {/* Save Variables Inputs */}
                <div className="p-4 bg-brand-gold/5 border border-brand-gold/20 rounded-xl space-y-4">
                  <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                    <span>⚡ Integrations Settings Panel</span>
                  </h4>
                  
                  <div className="space-y-3.5">
                    {/* Google Apps Script Web App Field */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-semibold text-white uppercase tracking-wider" htmlFor="modal-script-url-input">
                        1. Google Apps Script Web App URL
                      </label>
                      <p className="text-[10px] text-brand-gray-muted leading-relaxed">
                        Syncs prospective leads automatically to Google Sheets & dispatches real-time notification emails.
                      </p>
                      <input
                        type="url"
                        placeholder="https://script.google.com/macros/s/.../exec"
                        value={appsScriptUrl}
                        onChange={(e) => setAppsScriptUrl(e.target.value)}
                        className="w-full bg-brand-dark text-brand-gray-light px-3 py-2.5 text-xs rounded border border-white/10 focus:outline-none focus:border-brand-gold font-mono"
                        id="modal-script-url-input"
                      />
                      {appsScriptUrl ? (
                        <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                          <span>✓ Active Sync:</span> {appsScriptUrl.substring(0, 45)}...
                        </p>
                      ) : (
                        <p className="text-[10px] text-brand-gray-muted italic">
                          ● Status: In Sandbox Simulation Mode (No real Emails/Sheets sync connected yet).
                        </p>
                      )}
                    </div>

                    {/* Google Analytics ID Field */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-semibold text-white uppercase tracking-wider" htmlFor="modal-ga-id-input">
                        2. Google Analytics Measurement ID (GA4 ID)
                      </label>
                      <p className="text-[10px] text-brand-gray-muted leading-relaxed">
                        Tracks visitor counts, button clicks, and lead form conversions. Paste your G-XXXXXXXXxx tracking code.
                      </p>
                      <input
                        type="text"
                        placeholder="G-XXXXXXXXXX"
                        value={gaId}
                        onChange={(e) => setGaId(e.target.value)}
                        className="w-full bg-brand-dark text-brand-gray-light px-3 py-2.5 text-xs rounded border border-white/10 focus:outline-none focus:border-brand-gold font-mono"
                        id="modal-ga-id-input"
                      />
                      {gaId ? (
                        <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                          <span>✓ Active Analytics:</span> {gaId} Loaded
                        </p>
                      ) : (
                        <p className="text-[10px] text-brand-gray-muted italic">
                          ● Status: Google Analytics is not tracking yet. Post your G- ID to activate.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSaveConfig(appsScriptUrl, gaId)}
                      className="w-full py-2.5 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-md mt-2"
                      id="modal-save-config-btn"
                    >
                      Save Configuration Settings
                    </button>
                  </div>
                </div>

                {/* Step-by-Step Instructions */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">📋 Step-By-Step Configuration Instructions</h4>
                  
                  <div className="space-y-3.5 text-xs text-brand-gray-light">
                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                      <p>
                        <strong>Create a Google Sheet:</strong> Open your Google Drive, create a new <strong>Google Sheet</strong>, and name it <code>LEXISERV Enquiries</code>.
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                      <p>
                        <strong>Open Apps Script Editor:</strong> In the Google Sheet top menu, click on <strong>Extensions</strong> → <strong>Apps Script</strong>.
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                      <div className="space-y-2 w-full">
                        <p>
                          <strong>Paste Code Block:</strong> Delete any default text in the editor panel. Click the button below to copy this robust auto-email script & paste it there:
                        </p>
                        
                        <div className="relative bg-brand-dark/80 rounded-lg p-3 border border-white/5 font-mono text-[10px] text-slate-300 max-h-[160px] overflow-y-auto whitespace-pre leading-normal scrollbar-thin">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(APPS_SCRIPT_SOURCE);
                              setCopiedScript(true);
                              setTimeout(() => setCopiedScript(false), 2000);
                            }}
                            className="absolute top-2 right-2 p-1.5 bg-brand-charcoal hover:bg-white/10 text-brand-gold rounded border border-white/10 transition-all flex items-center gap-1 cursor-pointer"
                            id="copy-script-block-btn"
                          >
                            {copiedScript ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                            {copiedScript ? "Copied!" : "Copy Code"}
                          </button>
                          {APPS_SCRIPT_SOURCE}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">4</span>
                      <p>
                        <strong>Secure Deployment:</strong> Click <strong>Deploy</strong> (top-right blue button) &rarr; select <strong>New Deployment</strong>. Click the gear icon next to &ldquo;Select type&rdquo; and select &ldquo;Web App&rdquo;. Set configuration parameters precisely:
                        <span className="block mt-1 sm:ml-2 text-[11px] text-brand-gold/90 font-mono">
                          • Description: <code>LEXISERV Form Webhook</code> <br />
                          • Execute as: <code>Me (your login email)</code> <br />
                          • Who has access: <code>Anyone</code>
                        </span>
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">5</span>
                      <p>
                        <strong>Authorize Access & Publish:</strong> Click <strong>Deploy</strong>. Google will ask you to authorize access so it can send emails. Approve it (click <em>Advanced</em> &rarr; <em>Go to Untitled project (unsafe)</em> to allow permissions). Finally, copy the generated <strong>Web App URL</strong> and paste it into the field at the top of this panel!
                      </p>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 text-brand-gold flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">6</span>
                      <p>
                        <strong>Install Google Analytics (GA4):</strong> Go to <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">Google Analytics</a>, sign in using your business email, and create a property named <code>LEXISERV</code>. Under Data Streams, select <strong>Web</strong>, enter your website URL, then copy the <strong>Measurement ID</strong> (which starts with <code>G-</code>). Paste this ID into the <strong>Google Analytics Measurement ID</strong> block above and click Save to instantly activate tracking!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowSetupModal(false)}
                  className="px-4 py-2 border border-white/10 hover:bg-white/5 text-white rounded text-xs px-5 transition-colors cursor-pointer"
                  id="modal-close-action-btn"
                >
                  Done Setup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </form>
  );
}

// Full, fully-operational Google Apps Script configuration source code template for easy 1-click clipboard coping
const APPS_SCRIPT_SOURCE = `// GOOGLE APPS SCRIPT CODE - LEXISERV LEAD DISPATCHER & INTEGRATION
// FOR NEW FOUNDERS (NO CODING KNOWLEDGE REQUIRED)

function doPost(e) {
  try {
    // 1. Establish sheet connection (select first sheet automatically)
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getActiveSheet();
    
    // Auto-create headers if the sheet is completely empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["TIMESTAMP", "NAME", "EMAIL", "PHONE/WHATSAPP", "CLIENT TYPE", "SERVICE INTERESTED", "NOTES/BRIEF"]);
      sheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#d4af37").setFontColor("#121212");
    }

    // 2. Read lead parameters passed from the Enquiry Form
    var name = e.parameter.name || "N/A";
    var email = e.parameter.email || "N/A";
    var phone = e.parameter.phone || "N/A";
    var clientType = e.parameter.clientType || "Individual";
    var service = e.parameter.service || "N/A";
    var notes = e.parameter.notes || "";
    var timestamp = new Date();

    // 3. Append details as a new row to the Spreadsheet
    sheet.appendRow([timestamp, name, email, phone, clientType, service, notes]);

    // 4. Dispatch Email Notification directly to your workspace email
    var adminEmail = "lexiserv.advisory@gmail.com"; 
    
    var emailSubject = "🔥 New LEXISERV Lead: " + name + " (" + service + ")";
    
    var emailBody = "Hello Lexiserv Team,\\n\\n" +
                    "A potential client has just submitted an advisory enquiry through the LEXISERV web portal. " +
                    "The details are compiled below:\\n\\n" +
                    "===============================================\\n" +
                    "👤 Consultee Name:  " + name + "\\n" +
                    "📧 Email Address:    " + email + "\\n" +
                    "📞 Phone / WhatsApp: " + phone + "\\n" +
                    "💼 Client Segment:   " + clientType + "\\n" +
                    "🏛️ Services Needed:  " + service + "\\n" +
                    "-----------------------------------------------\\n" +
                    "📝 Client Notes & Description:\\n" +
                    (notes ? notes : "(No extra brief description was provided by the user)") + "\\n" +
                    "===============================================\\n\\n" +
                    "⏱️ Action Required:\\n" +
                    "Please verify phone details in India or global WhatsApp prefix, and connect with the client " +
                    "directly from your team dashboard.\\n\\n" +
                    "Sent automatically via LEXISERV Apps Script Hub.\\n" +
                    "Timestamp: " + timestamp.toString();

    // Send the email securely
    MailApp.sendEmail({
      to: adminEmail,
      subject: emailSubject,
      body: emailBody,
      replyTo: email
    });

    // 5. Send successful JSON response (bypasses standard redirection issues)
    return ContentService.createTextOutput(JSON.stringify({ "status": "success", "message": "Lead received safely and notification dispatched" }))
                         .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Graceful error logging & return back to application
    return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}`;

