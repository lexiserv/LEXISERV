import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle, FileText, ListChecks, HelpCircle, ArrowUpRight, MessageSquare, ShieldCheck, Mail, Building } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LeadForm from "@/components/LeadForm";
import { SERVICES_DATA } from "@/data/services";
import FAQAccordion from "./FAQAccordion"; // Let's build a client accordion for high usability

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Statically pre-compile all service pages for server-side SEO speed
export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    notFound();
  }

  // Generate FAQ schema markup for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main className="pb-24">
        
        {/* Top Breadcrumb Navigation */}
        <section className="bg-brand-charcoal/20 py-4 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <Link href="/services" className="inline-flex items-center gap-1.5 text-brand-gray-muted hover:text-brand-gold transition-colors" id="back-to-services">
                <ArrowLeft size={14} />
                Back to Practices
              </Link>
              <div className="flex items-center gap-2 text-brand-gray-muted">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                <span>/</span>
                <span className="text-brand-gold font-medium">{service.title}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Section of Service */}
        <section className="py-12 md:py-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-[20%] right-[10%] w-[30rem] h-[30rem] bg-brand-gold rounded-full blur-[130px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-gold-muted border border-brand-gold/20 px-2.5 py-1 rounded bg-brand-gold/5 inline-block mb-3">
              {service.category} Practice
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              {service.title} Services
            </h1>
            <p className="text-brand-gray-light text-sm sm:text-base leading-relaxed max-w-3xl">
              {service.tagline}
            </p>
          </div>
        </section>

        {/* Main Content Layout Block */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Essential details */}
            <div className="lg:col-span-7 space-y-10 md:space-y-12">
              
              {/* 1. Overview */}
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white border-b border-white/5 pb-2">
                  Practice Overview
                </h2>
                <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                  {service.overview}
                </p>
              </div>

              {/* 2. Key Benefits */}
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white border-b border-white/5 pb-2">
                  Key Strategic Benefits
                </h2>
                <div className="grid grid-cols-1 gap-3.5">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 bg-brand-charcoal/30 p-4 rounded-lg border border-white/5">
                      <span className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs shrink-0 font-bold mt-0.5">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm text-brand-gray-light leading-relaxed">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Operational Requirements */}
              <div className="space-y-4 bg-brand-charcoal/20 p-6 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-brand-gold mb-2">
                  <ListChecks className="w-5 h-5" />
                  <h3 className="font-display text-md sm:text-lg font-bold text-white">
                    Mandatory Documentation Requirements
                  </h3>
                </div>
                <p className="text-brand-gray-muted text-xs leading-relaxed mb-4">
                  Bring these credentials to pre-qualify your compliance setup with state registrars. We accept secure digital outputs (PDF/JPEG formats) through our encrypted portals.
                </p>
                <ul className="space-y-2.5">
                  {service.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-brand-gray-light leading-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0 animate-pulse" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Steps & Process */}
              <div className="space-y-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white border-b border-white/5 pb-2">
                  Step-by-step Compliance Handling
                </h2>
                <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-brand-gold/20">
                  {service.process.map((step, i) => (
                    <div key={i} className="relative group">
                      {/* Bullet circle */}
                      <span className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-brand-dark border-2 border-brand-gold flex items-center justify-center text-[8px] text-brand-gold font-bold group-hover:bg-brand-gold transition-colors" />
                      <h4 className="font-display font-bold text-white text-sm sm:text-base mb-1.5">
                        Step {i + 1}: {step.title}
                      </h4>
                      <p className="text-brand-gray-muted text-xs leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Specific FAQs */}
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white border-b border-white/5 pb-2">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion faqs={service.faqs} />
              </div>

            </div>

            {/* Right Column: Checkout Consultation Lead form */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <LeadForm initialServiceSlug={slug} />
              
              {/* Dynamic conversion trust box */}
              <div className="bg-brand-charcoal/20 rounded-xl p-6 border border-white/5 space-y-4 text-left">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  MUMBAI ADVISORY HEADQUARTERS
                </div>
                <p className="text-brand-gray-muted text-xs leading-relaxed">
                  Our operational consultants direct processing from our primary workspace at <strong>Dahisar East, Mumbai, Maharashtra, India.</strong> All digital signature creations, official government portal updates, and physical document compilations are tracked internally to preserve confidentiality.
                </p>
                <div className="border-t border-white/5 pt-3.5 flex flex-col gap-2.5 text-xs text-brand-gray-light">
                  <div className="flex items-center gap-2 text-brand-gray-muted">
                    <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>advisory@lexiserv.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <a href="https://wa.me/918055513330" target="_blank" rel="noreferrer" className="text-brand-gold hover:underline">
                      +91 80555 13330 (Fast Connect)
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
