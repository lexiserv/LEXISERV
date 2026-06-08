import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, BookOpen, User, Calendar, MessageSquare, ChevronRight, Share2, CornerDownRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { INSIGHTS_DATA } from "@/data/insights";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(INSIGHTS_DATA).map((slug) => ({
    slug,
  }));
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = INSIGHTS_DATA[slug];

  if (!article) {
    notFound();
  }

  // Construct JSON-LD Article Schema for premium localized search optimization
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": article.title,
    "description": article.metaDesc,
    "datePublished": article.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "LEXISERV Advisory Board"
    },
    "publisher": {
      "@type": "Organization",
      "name": "LEXISERV",
      "logo": {
        "@type": "ImageObject",
        "url": "https://picsum.photos/seed/lexiserv/200/200"
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden pt-24 font-sans text-brand-gray-light">
      <Navbar />

      {/* Inject Structured Metadata Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      <main className="pb-24">
        
        {/* Breadcrumbs Navigation */}
        <section className="bg-brand-charcoal/20 py-4 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <Link href="/insights" className="inline-flex items-center gap-1.5 text-brand-gray-muted hover:text-brand-gold transition-colors" id="back-to-insights">
                <ArrowLeft size={14} />
                Back to Insights
              </Link>
              <div className="flex items-center gap-2 text-brand-gray-muted">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/insights" className="hover:text-white transition-colors">Insights</Link>
                <span>/</span>
                <span className="text-brand-gold font-medium line-clamp-1 max-w-xs">{article.title}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Layout Body */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <article className="space-y-8">
            
            {/* Header info */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-gold-muted border border-brand-gold/15 px-2.5 py-1 rounded bg-brand-gold/5 inline-block">
                {article.category} Regulatory Bulletin
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
                {article.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 border-y border-white/5 py-4 text-xs text-brand-gray-muted">
                <div className="flex items-center gap-1.5">
                  <User size={13} className="text-brand-gold" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-brand-gold" />
                  <span>{article.publishedAt}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="text-brand-gold" />
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>

            {/* Subtext executive summary */}
            <div className="bg-brand-charcoal p-6 rounded-lg border-l-2 border-brand-gold text-brand-gray-light text-xs sm:text-sm italic leading-relaxed">
              <strong>Executive Summary:</strong> {article.summary}
            </div>

            {/* Dynamic Content Sections */}
            <div className="space-y-8 pt-4">
              {article.sections.map((sec, index) => (
                <div key={index} className="space-y-4">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <CornerDownRight size={16} className="text-brand-gold" />
                    {sec.heading}
                  </h3>
                  <div className="space-y-4">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed text-justify"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action advisory help box */}
            <div className="bg-gradient-to-br from-brand-charcoal to-brand-dark p-6 sm:p-8 rounded-xl border border-white/10 space-y-4 shadow-xl mt-12">
              <h4 className="font-display font-bold text-white text-md sm:text-lg">
                Need Specific Statutory Assistance for Your Setup?
              </h4>
              <p className="text-brand-gray-muted text-xs sm:text-sm leading-relaxed">
                Rules, thresholds, and tax codes under the MCA and state stamp guidelines are highly intricate. Don&apos;t risk rejections or compliance fines by relying on static templates. Talk live with our expert advisory team.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/contact"
                  className="px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-brand-dark font-display font-bold text-xs uppercase tracking-wider rounded text-center"
                  id="guide-advisory-btn"
                >
                  Schedule Advisory Case
                </Link>
                <a
                  href="https://wa.me/918055513330"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 text-brand-gray-light text-xs font-semibold rounded text-center flex items-center justify-center gap-1.5 border border-white/5"
                  id="guide-wa-btn"
                >
                  <MessageSquare size={14} className="text-emerald-500" />
                  Connect via WhatsApp
                </a>
              </div>
            </div>

          </article>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
