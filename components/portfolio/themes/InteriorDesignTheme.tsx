"use client";

import { useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { FaqAccordion } from "@/components/portfolio/faq-accordion";
import type { Portfolio, Space, Section, Testimonial, FooterLink, ProcessStep } from "@/types";

interface ThemeProps {
  portfolio: Portfolio & {
    spaces: Space[];
    sections: Section[];
    testimonials: Testimonial[];
    faqs: any[];
    footerLinks: FooterLink[];
    processSteps: ProcessStep[];
  };
}

export function InteriorDesignTheme({ portfolio }: ThemeProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#2C2C2C]">

      {/* ── Sticky Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/80 backdrop-blur-md border-b border-stone-100/60">
        <div className="flex items-center justify-between px-4 sm:px-6 md:px-12 h-16 md:h-[72px]">
          <span className="font-display text-base md:text-xl font-bold tracking-tight truncate mr-4">
            {portfolio.studioName}
          </span>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {portfolio.instagram && (
              <a
                href={portfolio.instagram.startsWith("http") ? portfolio.instagram : `https://${portfolio.instagram}`}
                target="_blank"
                className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#A79277] transition-colors"
              >
                Instagram
              </a>
            )}
            {portfolio.linkedin && (
              <a
                href={portfolio.linkedin.startsWith("http") ? portfolio.linkedin : `https://${portfolio.linkedin}`}
                target="_blank"
                className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#A79277] transition-colors"
              >
                LinkedIn
              </a>
            )}
            {portfolio.whatsapp && (
              <a
                href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                className="text-[9px] uppercase tracking-[0.4em] font-bold bg-[#2C2C2C] text-white px-5 py-2.5 hover:bg-[#A79277] transition-colors"
              >
                Get in Touch
              </a>
            )}
            <a
              href="#contact"
              className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 hover:text-[#A79277] transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-sm hover:bg-stone-100 transition-colors"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-[#2C2C2C] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#2C2C2C] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#2C2C2C] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#F9F8F6] border-t border-stone-100 px-4 py-6 flex flex-col gap-4">
            <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest text-[#2C2C2C] hover:text-[#A79277] transition-colors py-2 border-b border-stone-100">
              Contact
            </a>
            {portfolio.instagram && (
              <a
                href={portfolio.instagram.startsWith("http") ? portfolio.instagram : `https://${portfolio.instagram}`}
                target="_blank"
                className="text-sm font-bold uppercase tracking-widest text-stone-400 hover:text-[#A79277] transition-colors py-2 border-b border-stone-100"
              >
                Instagram
              </a>
            )}
            {portfolio.linkedin && (
              <a
                href={portfolio.linkedin.startsWith("http") ? portfolio.linkedin : `https://${portfolio.linkedin}`}
                target="_blank"
                className="text-sm font-bold uppercase tracking-widest text-stone-400 hover:text-[#A79277] transition-colors py-2 border-b border-stone-100"
              >
                LinkedIn
              </a>
            )}
            {portfolio.whatsapp && (
              <a
                href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                className="text-[9px] uppercase tracking-[0.4em] font-bold bg-[#2C2C2C] text-white px-5 py-3 text-center hover:bg-[#A79277] transition-colors"
              >
                Get in Touch
              </a>
            )}
          </div>
        )}
      </nav>

      {/* ── Hero Header ── */}
      <header className="relative min-h-screen flex flex-col justify-end px-4 sm:px-6 md:px-16 pb-14 md:pb-20 pt-32 md:pt-40 overflow-hidden">
        {/* Featured image background */}
        {portfolio.featuredImage && (
          <>
            <img
              src={portfolio.featuredImage}
              alt={`${portfolio.studioName} hero`}
              className="absolute inset-0 w-full h-full object-cover -z-20"
            />
            <div className="absolute inset-0 bg-[#F9F8F6]/75 -z-10" />
          </>
        )}

        {/* Large ghost text */}
        <div className="absolute top-1/2 -translate-y-1/2 right-0 font-display text-[28vw] md:text-[22vw] font-bold text-black/[0.025] select-none pointer-events-none leading-none uppercase italic whitespace-nowrap">
          {portfolio.studioName}
        </div>

        {/* Decorative top-left line */}
        <div className="absolute top-24 md:top-32 left-4 md:left-16 flex items-center gap-4">
          <div className="h-[1px] w-10 md:w-16 bg-[#A79277]" />
          <span className="text-[9px] uppercase tracking-[0.6em] text-[#A79277] font-bold" suppressHydrationWarning>
            Est. {new Date().getFullYear() - 5}
          </span>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          <h1 className="font-display text-[17vw] sm:text-[14vw] md:text-[11vw] font-bold leading-[0.82] tracking-tighter mb-10 md:mb-16">
            {portfolio.studioName}
            <span className="text-[#A79277]">.</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end border-t border-stone-200 pt-8 md:pt-12">
            <div className="md:col-span-6">
              <p className="font-display text-xl sm:text-2xl md:text-3xl leading-snug italic text-[#666]">
                &ldquo;{portfolio.bio}&rdquo;
              </p>
            </div>
            <div className="md:col-span-6 flex md:justify-end">
              <a
                href="#spaces"
                className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] font-bold text-[#2C2C2C] hover:text-[#A79277] transition-colors group"
              >
                <span>Explore Spaces</span>
                <svg width="40" height="1" viewBox="0 0 40 1" className="group-hover:w-16 transition-all duration-300">
                  <line x1="0" y1="0.5" x2="40" y2="0.5" stroke="currentColor" strokeWidth="1"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Marquee Divider ── */}
      <div className="bg-[#2C2C2C] text-[#F9F8F6] py-4 md:py-5 overflow-hidden whitespace-nowrap">
        <div className="flex gap-0 animate-[marquee_20s_linear_infinite]" style={{ width: "max-content" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.5em] font-bold mx-8 md:mx-12 opacity-40">
              Curated Spaces &nbsp;·&nbsp; Physical Presence &nbsp;·&nbsp; Verified Locations &nbsp;·&nbsp; {portfolio.studioName}
            </span>
          ))}
        </div>
      </div>

      {/* ── Custom Narrative Sections ── */}
      {portfolio.sections.length > 0 && (
        <section className="px-4 sm:px-6 md:px-16 max-w-[1600px] mx-auto py-20 md:py-40">
          <div className="flex flex-col gap-20 md:gap-40">
            {portfolio.sections.map((section: Section, idx: number) => (
              <div
                key={section.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center`}
              >
                {/* Image */}
                <div className={`relative group overflow-hidden ${idx % 2 !== 0 ? "md:order-last" : ""}`}>
                  {section.image ? (
                    <>
                      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 text-[8px] uppercase tracking-[0.5em] font-bold text-[#A79277]">
                        {section.title}
                      </div>
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] object-cover transition-transform duration-1000 scale-105 group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </>
                  ) : (
                    <div className="aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] bg-stone-100 flex items-center justify-center border border-stone-200">
                      <span className="font-display italic text-stone-300 text-xl md:text-2xl">Atmosphere {idx + 1}</span>
                    </div>
                  )}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-6 md:gap-8">
                  <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] font-bold">
                    Chapter {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-[0.9] tracking-tight">
                    {section.title}
                  </h2>
                  <div className="h-[1px] w-16 bg-[#A79277]" />
                  <p className="text-[#666] text-base md:text-lg leading-relaxed whitespace-pre-wrap font-medium">
                    {section.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Design Process ── */}
      {portfolio.processSteps.length > 0 && (
        <section className="py-20 md:py-40 px-4 sm:px-6 md:px-16 bg-white overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6 md:gap-8">
              <div className="max-w-2xl">
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-4 md:mb-6 block font-bold">The Journey</span>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.85]">
                  How We<br />Create<span className="text-[#A79277]">.</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm text-stone-400 leading-relaxed font-medium uppercase tracking-widest">
                A methodical approach to turning your vision into a reality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-10">
              {portfolio.processSteps.map((step, idx) => (
                <div key={step.id} className="relative group p-6 md:p-10 bg-[#F9F8F6] border border-stone-100 hover:border-[#A79277]/30 transition-all duration-500">
                  <div className="relative z-10">
                    <span className="text-[9px] uppercase tracking-[0.4em] text-[#A79277] font-bold mb-4 md:mb-6 block">Phase {idx + 1}</span>
                    <h3 className="font-display text-xl md:text-2xl font-bold mb-4 md:mb-6 tracking-tight text-[#2C2C2C]">{step.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed font-medium">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Spaces Showcase ── */}
      {portfolio.spaces.length > 0 && (
        <section className="bg-[#1C1C1C] text-[#F9F8F6] py-20 md:py-40 px-4 sm:px-6 md:px-16">
          <div className="max-w-[1600px] mx-auto">
            {/* Section header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 pb-10 md:pb-12 border-b border-white/10 gap-6 md:gap-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-4 block font-bold">Featured Locations</span>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold tracking-tighter leading-[0.85]">
                  Our Spaces<span className="text-white/10">.</span>
                </h2>
              </div>
              <p className="hidden md:block max-w-xs text-sm text-stone-400 leading-relaxed tracking-wide">
                Every entry is a dialogue between vision and soul — refined through materials, light, and intention.
              </p>
            </div>

            {/* Spaces list */}
            <div className="flex flex-col">
              {portfolio.spaces.map((space: Space, idx: number) => (
                <div key={space.id} className="group border-b border-white/10 py-12 md:py-20 first:pt-0">
                  {/* Index + title */}
                  <div className="flex items-baseline gap-4 md:gap-6 mb-8 md:mb-16 flex-wrap">
                    <span className="font-display text-[#A79277] text-sm font-bold tracking-widest flex-shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                      {space.title}
                    </h3>
                    <div className="hidden md:block flex-1 h-[1px] bg-white/10 ml-4" />
                    {space.year && (
                      <span className="hidden md:block text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                        {space.year}
                      </span>
                    )}
                  </div>

                  {/* Space Gallery */}
                  <div className={`grid grid-cols-1 ${space.gallery.length === 2 ? 'sm:grid-cols-2' : space.gallery.length >= 3 ? 'sm:grid-cols-3' : ''} gap-px bg-white/5 mb-8 md:mb-12 overflow-hidden`}>
                    {space.gallery.map((url, i) => (
                      <div key={i} className="relative overflow-hidden group/img">
                        <img
                          src={url}
                          alt={`${space.title} — gallery ${i + 1}`}
                          className="w-full aspect-[4/3] sm:aspect-[16/10] object-cover group-hover/img:scale-[1.05] transition-transform duration-1000"
                        />
                      </div>
                    ))}
                    {space.gallery.length === 0 && (
                      <div className="col-span-full aspect-[16/7] bg-white/5 flex items-center justify-center text-stone-600 italic">
                        No images added yet
                      </div>
                    )}
                  </div>

                  {/* Specs grid */}
                  <div className="flex flex-wrap gap-x-8 md:gap-x-16 gap-y-5 md:gap-y-6 border-t border-white/10 pt-8 md:pt-10">
                    {[
                      { label: "Location", val: space.location },
                      { label: "Area", val: space.area },
                      { label: "Services", val: space.services },
                      { label: "Price / Budget", val: space.budgetRange },
                      { label: "Availability", val: space.year },
                    ]
                      .filter((s) => s.val)
                      .map((spec) => (
                        <div key={spec.label}>
                          <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">{spec.label}</p>
                          <p className="text-xs font-medium tracking-widest uppercase text-stone-300">{spec.val}</p>
                        </div>
                      ))}

                    {space.customFields && Object.entries(space.customFields as Record<string, string>).map(([label, val]) => (
                      <div key={label}>
                        <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">{label}</p>
                        <p className="text-xs font-medium tracking-widest uppercase text-stone-300">{val}</p>
                      </div>
                    ))}

                    <div className="w-full flex flex-col gap-6 mt-4 md:mt-6">
                      {space.overview && (
                        <div className="border-l border-[#A79277]/40 pl-6 md:pl-8 max-w-4xl">
                          <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-3">Overview</p>
                          <p className="font-display text-lg md:text-xl italic text-stone-400 leading-snug">
                            &ldquo;{space.overview}&rdquo;
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {space.goals && (
                          <div>
                            <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">Goals</p>
                            <p className="text-sm text-stone-400 leading-relaxed">{space.goals}</p>
                          </div>
                        )}
                        {space.challenges && (
                          <div>
                            <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">Notes</p>
                            <p className="text-sm text-stone-400 leading-relaxed">{space.challenges}</p>
                          </div>
                        )}
                        {space.concept && (
                          <div>
                            <p className="text-[8px] uppercase tracking-[0.5em] text-[#A79277] font-bold mb-2">Concept</p>
                            <p className="text-sm text-stone-400 leading-relaxed">{space.concept}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-20 md:py-40 px-4 sm:px-6 md:px-16 bg-white">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
              {/* Sticky label */}
              <div className="md:col-span-4">
                <div className="md:sticky md:top-28">
                  <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-4 md:mb-6 block font-bold">Voices</span>
                  <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none mb-6 md:mb-8">
                    What Clients<br />Say.
                  </h2>
                  <div className="h-[2px] w-16 bg-[#A79277]" />
                </div>
              </div>

              {/* Testimonial cards */}
              <div className="md:col-span-8 flex flex-col gap-10 md:gap-20">
                {portfolio.testimonials.map((t: Testimonial) => (
                  <div
                    key={t.id}
                    className="bg-[#F9F8F6] p-6 sm:p-10 md:p-16 border border-stone-100 hover:border-[#A79277]/30 transition-colors duration-500 group"
                  >
                    <svg fill="#A79277" viewBox="0 0 24 24" className="w-7 h-7 md:w-8 md:h-8 mb-6 md:mb-8 opacity-30 group-hover:opacity-60 transition-opacity">
                      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V11H12.017V10C12.017 7.79086 13.8079 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6739 18 19.017 18H17.017V21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 8.89543 2.017 10V11H0.017V10C0.017 7.79086 1.80787 6 4.017 6H7.017C8.67386 6 10.017 7.34315 10.017 9V15C10.017 16.6569 8.67386 18 7.017 18H5.017V21H2.017Z" />
                    </svg>
                    <p className="font-display text-xl sm:text-2xl md:text-3xl leading-snug text-[#333] mb-8 md:mb-12 italic">
                      &ldquo;{t.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-4 md:gap-5 border-t border-stone-200 pt-6 md:pt-8">
                      {t.image && (
                        <img src={t.image} className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-2 ring-[#A79277]/20 flex-shrink-0" alt={t.clientName} />
                      )}
                      <div>
                        <h4 className="font-bold text-sm tracking-tight">{t.clientName}</h4>
                        {t.clientRole && (
                          <p className="text-[10px] text-[#A79277] uppercase tracking-widest mt-1 font-bold">{t.clientRole}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {portfolio.faqs.length > 0 && (
        <section className="py-20 md:py-40 px-4 sm:px-6 md:px-16 bg-[#F9F8F6] border-t border-stone-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 md:mb-20">
              <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-4 md:mb-6 block font-bold">FAQ</span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none">
                Frequently Asked.
              </h2>
            </div>
            <FaqAccordion faqs={portfolio.faqs} />
          </div>
        </section>
      )}

      {/* ── Location ── */}
      {portfolio.locationAddress && (
        <section className="bg-[#F9F8F6] py-20 md:py-40 px-4 sm:px-6 md:px-16 border-t border-stone-100">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
              <div className="md:col-span-4">
                <span className="text-[10px] uppercase tracking-[0.7em] text-[#A79277] mb-4 md:mb-6 block font-bold">Location</span>
                <h2 className="font-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none mb-8 md:mb-10">Visit Our<br />Studio.</h2>
                <div className="h-[1px] w-16 bg-[#A79277] mb-8 md:mb-10" />
                <p className="text-[#2C2C2C] text-lg font-bold mb-4 uppercase tracking-widest">{portfolio.studioName}</p>
                <p className="text-stone-500 text-sm leading-relaxed max-w-xs mb-8 md:mb-10 font-medium">{portfolio.locationAddress}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(portfolio.locationAddress)}`}
                  target="_blank"
                  className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold text-[#A79277] hover:text-[#2C2C2C] transition-colors"
                >
                  Get Directions
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>
              <div className="md:col-span-8">
                <div className="h-[280px] sm:h-[380px] md:h-[500px] w-full bg-stone-200 grayscale contrast-125 border border-stone-100 shadow-2xl overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(portfolio.locationAddress)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    className="opacity-80 hover:opacity-100 transition-opacity duration-700"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Contact / Lead Form ── */}
      <section id="contact" className="bg-[#1C1C1C] text-[#F9F8F6] py-20 md:py-40 px-4 sm:px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          <div>
            <span className="text-[9px] uppercase tracking-[0.7em] text-[#A79277] mb-6 md:mb-8 block font-bold">New Spaces</span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tighter leading-[0.85] mb-6 md:mb-8">
              Let&apos;s Begin<br />
              Together<span className="text-[#A79277]">.</span>
            </h2>
            <p className="text-stone-400 text-base leading-relaxed max-w-sm font-light">
              Every great space starts with a conversation. Tell us about your vision and we&apos;ll bring it to life.
            </p>

            <div className="mt-10 md:mt-16 flex flex-col gap-4">
              {portfolio.instagram && (
                <a
                  href={portfolio.instagram.startsWith("http") ? portfolio.instagram : `https://${portfolio.instagram}`}
                  target="_blank"
                  className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-stone-500 hover:text-[#A79277] transition-colors"
                >
                  <span className="w-6 h-[1px] bg-current" />
                  Instagram
                </a>
              )}
              {portfolio.linkedin && (
                <a
                  href={portfolio.linkedin.startsWith("http") ? portfolio.linkedin : `https://${portfolio.linkedin}`}
                  target="_blank"
                  className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-stone-500 hover:text-[#A79277] transition-colors"
                >
                  <span className="w-6 h-[1px] bg-current" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          <div className="bg-white/[0.04] p-6 sm:p-10 md:p-14 border border-white/[0.08] backdrop-blur-sm">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 md:py-16 px-4 sm:px-6 md:px-16 bg-[#111] text-stone-600 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
          <p className="font-display text-xl md:text-2xl font-bold tracking-tighter text-stone-500" suppressHydrationWarning>
            {portfolio.studioName}
          </p>

          {portfolio.footerLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-10 gap-y-3">
              {portfolio.footerLinks.map((link: FooterLink) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  className="text-[9px] uppercase tracking-[0.35em] font-bold hover:text-stone-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          <p className="text-[9px] uppercase tracking-widest" suppressHydrationWarning>
            © {new Date().getFullYear()} {portfolio.studioName}
          </p>
        </div>
      </footer>

      {/* Marquee animation */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
