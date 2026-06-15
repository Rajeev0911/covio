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

// Smart Icon Mapping Utility based on title keywords
function getSectionIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("wifi") || t.includes("internet") || t.includes("network") || t.includes("connection")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
      </svg>
    );
  }
  if (t.includes("meal") || t.includes("food") || t.includes("breakfast") || t.includes("dinner") || t.includes("lunch") || t.includes("cook") || t.includes("kitchen") || t.includes("mess") || t.includes("canteen")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  if (t.includes("housekeeping") || t.includes("clean") || t.includes("maid") || t.includes("waste") || t.includes("sweep") || t.includes("dust") || t.includes("hygiene")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    );
  }
  if (t.includes("power") || t.includes("backup") || t.includes("electricity") || t.includes("generator") || t.includes("ups") || t.includes("volt")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }
  if (t.includes("wash") || t.includes("laundry") || t.includes("dry") || t.includes("machine") || t.includes("cloth")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    );
  }
  if (t.includes("security") || t.includes("cctv") || t.includes("guard") || t.includes("camera") || t.includes("lock") || t.includes("biometric") || t.includes("safe") || t.includes("warden")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  if (t.includes("park") || t.includes("car") || t.includes("bike") || t.includes("vehicle") || t.includes("garage")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <circle cx="7" cy="15" r="2" />
        <circle cx="17" cy="15" r="2" />
      </svg>
    );
  }
  if (t.includes("gym") || t.includes("fit") || t.includes("workout") || t.includes("health") || t.includes("sport") || t.includes("exercise")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h11M6.5 17.5h11M12 2v20M6.5 6.5A3.5 3.5 0 0 1 3 10M17.5 6.5A3.5 3.5 0 0 0 21 10M6.5 17.5A3.5 3.5 0 0 0 3 14M17.5 17.5A3.5 3.5 0 0 1 21 14" />
      </svg>
    );
  }
  if (t.includes("lounge") || t.includes("common") || t.includes("sofa") || t.includes("play") || t.includes("recreation") || t.includes("tv") || t.includes("game") || t.includes("theater")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 18v3M20 18v3M19 9h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2M5 9H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2M4 10v4M20 10v4M8 14h8M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M6 5h12v4H6z" />
      </svg>
    );
  }
  if (t.includes("lift") || t.includes("elevator") || t.includes("escalator")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <polyline points="9 10 12 7 15 10" />
        <polyline points="9 14 12 17 15 14" />
      </svg>
    );
  }
  if (t.includes("water") || t.includes("shower") || t.includes("bath") || t.includes("supply") || t.includes("hot") || t.includes("ro")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
      </svg>
    );
  }
  if (t.includes("balcony") || t.includes("garden") || t.includes("terrace") || t.includes("view") || t.includes("outdoor") || t.includes("lawn")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20M12 2v20" />
      </svg>
    );
  }
  // Default home icon
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function PGTheme({ portfolio }: ThemeProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const getWhatsAppLink = (roomTitle?: string) => {
    const phone = portfolio.whatsapp ? portfolio.whatsapp.replace(/\D/g, "") : "";
    const text = roomTitle
      ? `Hi! I am interested in booking/visiting the room: "${roomTitle}" at ${portfolio.studioName}. Please share availability.`
      : `Hi! I am interested in knowing more about ${portfolio.subCategory || "shared"} accommodation spaces at ${portfolio.studioName}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#2D2A26] font-sans antialiased selection:bg-[#FF6A39] selection:text-white">

      {/* ── Sticky Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF9]/90 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 md:w-8 md:h-8 bg-[#FF6A39] text-white rounded-lg flex items-center justify-center text-[9px] font-black shadow-md shadow-orange-200 flex-shrink-0">
              {portfolio.category || "PG"}
            </span>
            <span className="font-extrabold tracking-tight text-stone-900 text-base md:text-xl truncate">
              {portfolio.studioName}
            </span>
            {portfolio.subCategory && (
              <span className="hidden sm:inline bg-orange-100/60 text-[#FF6A39] text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full border border-orange-200/50 flex-shrink-0">
                {portfolio.subCategory}
              </span>
            )}
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact" className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#2D2A26] hover:text-[#FF6A39] transition-colors">
              Book a Visit
            </a>
            {portfolio.whatsapp && (
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md shadow-emerald-100 flex items-center gap-2"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                WhatsApp
              </a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-orange-50 transition-colors"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-stone-800 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-stone-800 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-stone-800 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile menu drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#FDFBF9] border-t border-orange-100 px-4 py-6 flex flex-col gap-4">
            <a
              href="#rooms"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-widest text-stone-700 hover:text-[#FF6A39] transition-colors py-2"
            >
              Explore Rooms
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-widest text-stone-700 hover:text-[#FF6A39] transition-colors py-2"
            >
              Book a Visit
            </a>
            {portfolio.whatsapp && (
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 text-white px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-center flex items-center justify-center gap-2"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                Chat on WhatsApp
              </a>
            )}
          </div>
        )}
      </nav>

      {/* ── Hero Header ── */}
      <header className="relative pt-24 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] rounded-full bg-orange-100/40 blur-3xl -z-10" />
        <div className="absolute -bottom-20 left-0 w-[40vw] h-[40vw] md:w-[30vw] md:h-[30vw] rounded-full bg-emerald-50/40 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFF0EB] border border-orange-200/30 rounded-full mb-5 md:mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A39] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6A39]"></span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39]">
                Premium {portfolio.subCategory || "Shared"} Accommodation
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 md:mb-8 text-stone-900 leading-[1.05] uppercase">
              Live, Connect <br />
              &amp; <span className="text-[#FF6A39] underline decoration-orange-200 underline-offset-4 md:underline-offset-8">Thrive</span>.
            </h1>

            <p className="text-base md:text-lg text-stone-500 max-w-xl leading-relaxed mb-8 md:mb-10 font-medium">
              {portfolio.bio || "Experience high-quality shared spaces built for modern professionals and students. No brokerage, premium amenities, and a vibrant community waiting for you."}
            </p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-6 md:gap-x-8 mb-8 md:mb-10 border-l-2 border-orange-200 pl-4 md:pl-6 py-1">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#FF6A39]">Space Category</p>
                <p className="text-xs text-stone-400 font-medium">{portfolio.subCategory || portfolio.category || "Fully Managed"}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#FF6A39]">Location Hub</p>
                <p className="text-xs text-stone-400 font-medium">{portfolio.locationAddress?.split(",").pop()?.trim() || "Prime Cities"}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="#rooms"
                className="px-6 md:px-8 py-3.5 md:py-4 bg-[#2D2A26] text-white hover:bg-[#FF6A39] rounded-2xl font-bold uppercase tracking-widest text-xs transition-all shadow-lg text-center"
              >
                Explore Rooms
              </a>
              <a
                href="#contact"
                className="px-6 md:px-8 py-3.5 md:py-4 bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all text-center"
              >
                Schedule Tour
              </a>
            </div>
          </div>

          {/* Hero image — hidden on small phones, visible from sm up */}
          <div className="hidden sm:block lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="aspect-[4/5] lg:aspect-[4/5] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl relative border-4 border-white group max-h-[480px] lg:max-h-none">
              {(portfolio.featuredImage || portfolio.sections[0]?.image) ? (
                <img
                  src={portfolio.featuredImage || portfolio.sections[0].image!}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-[1.5s]"
                  alt={`${portfolio.studioName} Community`}
                />
              ) : (
                <img
                  src="https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-[1.5s]"
                  alt={`${portfolio.studioName} Space`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-orange-400 mb-2">Social Community</span>
                <h3 className="text-lg md:text-2xl font-black tracking-tight leading-snug">
                  More than just a room. <br />Join a vibrant home.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Key Amenities & Services (Dynamic Sections) ── */}
      {portfolio.sections.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-y border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10 md:mb-16">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-4 block">Hassle-Free Living</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">
                Amenities &amp; Features.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {portfolio.sections.map((section: Section) => {
                const hasImage = !!section.image;
                return (
                  <div
                    key={section.id}
                    className={`group border border-stone-100 rounded-2xl md:rounded-3xl hover:shadow-xl hover:shadow-orange-100/40 transition-all duration-300 flex flex-col overflow-hidden ${
                      hasImage ? "bg-[#FAF7F2]/20" : "bg-[#FDFBF9] p-5 md:p-8"
                    }`}
                  >
                    {hasImage ? (
                      <>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                          <img src={section.image!} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={section.title} />
                        </div>
                        <div className="p-5 md:p-8 flex flex-col flex-1">
                          <h3 className="text-lg md:text-xl font-black mb-2 text-stone-900 border-l-4 border-[#FF6A39] pl-3">{section.title}</h3>
                          {section.content && <p className="text-stone-500 text-xs leading-relaxed font-medium">{section.content}</p>}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100/50 text-[#FF6A39] rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                          {getSectionIcon(section.title)}
                        </div>
                        <h4 className="font-extrabold text-base md:text-lg text-[#2D2A26] mb-2">{section.title}</h4>
                        {section.content && <p className="text-xs text-stone-400 font-medium leading-relaxed">{section.content}</p>}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Rooms Showcase ── */}
      <section id="rooms" className="py-16 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-4 md:gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-3 block">Available Options</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">Choose Your Space.</h2>
            </div>
            <p className="text-stone-400 text-sm font-medium max-w-sm">
              Pricing and specs loaded dynamically. Check room details below to select the option that best fits your preference.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {portfolio.spaces.length > 0 ? (
              portfolio.spaces.map((space: Space) => {
                const customFieldsMap = (space.customFields || {}) as Record<string, string>;
                const genderVal = Object.entries(customFieldsMap).find(([k]) => k.toLowerCase() === "gender")?.[1];
                const sharingVal = Object.entries(customFieldsMap).find(([k]) => k.toLowerCase() === "sharing")?.[1] || space.area || "Sharing Room";

                return (
                  <div className="group bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-orange-100/30 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between">
                    <div>
                      <div className="aspect-[4/3] bg-stone-100 relative overflow-hidden">
                        {space.gallery.length > 0 ? (
                          <img
                            src={space.gallery[0]}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            alt={space.title}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-400 italic bg-stone-50">
                            No image
                          </div>
                        )}
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                          <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-extrabold text-[#FF6A39] shadow-sm">
                            {sharingVal}
                          </span>
                        </div>
                        {genderVal && (
                          <div className="absolute top-4 right-4">
                            <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-black shadow-sm">
                              {genderVal}
                            </span>
                          </div>
                        )}
                        <div className="absolute bottom-3 left-4">
                          <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-bold">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Available
                          </span>
                        </div>
                      </div>

                      <div className="p-5 md:p-8">
                        <h3 className="font-extrabold text-xl md:text-2xl tracking-tight text-stone-900 group-hover:text-[#FF6A39] transition-colors leading-snug mb-3">
                          {space.title}
                        </h3>

                        {space.location && (
                          <div className="flex items-center gap-2 text-stone-400 mb-4">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold">{space.location}</span>
                          </div>
                        )}

                        {space.gallery.length > 1 && (
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {space.gallery.slice(1).map((url, i) => (
                              <div key={i} className="aspect-video rounded-lg overflow-hidden border border-stone-100">
                                <img src={url} className="w-full h-full object-cover" alt="" />
                              </div>
                            ))}
                          </div>
                        )}

                        {space.overview && (
                          <p className="text-stone-500 text-sm leading-relaxed mb-5">{space.overview}</p>
                        )}
                        
                        {(space.goals || space.challenges || space.concept) && (
                          <div className="flex flex-col gap-3 mb-5 py-4 border-t border-stone-100">
                            {space.goals && <p className="text-[10px] text-stone-400"><span className="font-black text-[#FF6A39] uppercase mr-2">Features:</span>{space.goals}</p>}
                            {space.challenges && <p className="text-[10px] text-stone-400"><span className="font-black text-[#FF6A39] uppercase mr-2">Rules:</span>{space.challenges}</p>}
                            {space.concept && <p className="text-[10px] text-stone-400"><span className="font-black text-[#FF6A39] uppercase mr-2">Note:</span>{space.concept}</p>}
                          </div>
                        )}

                        {Object.entries(customFieldsMap).length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-100">
                            {Object.entries(customFieldsMap).map(([label, val]) => (
                              <span key={label} className="text-[9px] bg-stone-50 text-stone-500 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                                {label}: <span className="text-stone-800 font-extrabold">{val}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-5 md:p-8 pt-0 mt-auto">
                      <div className="flex items-baseline gap-2 mb-4 bg-orange-50/40 p-4 rounded-2xl border border-orange-100/30 justify-between">
                        <div>
                          <p className="text-[8px] uppercase tracking-widest font-bold text-stone-400">Rate</p>
                          <p className="text-2xl md:text-3xl font-black text-[#FF6A39]">{space.budgetRange || "Contract Pricing"}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <a href="#contact" className="py-3 bg-stone-900 hover:bg-[#FF6A39] text-white rounded-xl font-bold uppercase tracking-widest text-[9px] text-center transition-colors">
                          Book Visit
                        </a>
                        {portfolio.whatsapp && (
                          <a
                            href={getWhatsAppLink(space.title)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-3 border border-emerald-500 text-emerald-600 hover:bg-emerald-50 rounded-xl font-bold uppercase tracking-widest text-[9px] text-center flex items-center justify-center gap-1.5 transition-colors"
                          >
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-stone-100">
                <p className="text-stone-400 italic">No available options listed yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Booking Process ── */}
      {portfolio.processSteps.length > 0 && (
        <section className="py-16 md:py-32 px-4 sm:px-6 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-12 md:mb-24">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-4 block">Booking Steps</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">How it works.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {portfolio.processSteps.map((step, idx) => (
                <div key={step.id} className="relative group p-6 md:p-8 bg-white border border-stone-100/50 rounded-2xl md:rounded-3xl hover:border-orange-200 transition-all duration-300">
                  <span className="text-[9px] uppercase tracking-wider text-[#FF6A39] font-black bg-orange-50 px-3 py-1 rounded-full mb-4 md:mb-6 inline-block">
                    Phase {idx + 1}
                  </span>
                  <h3 className="text-lg md:text-xl font-black mb-3 md:mb-4 tracking-tight text-stone-900">{step.title}</h3>
                  {step.description && (
                    <p className="text-stone-500 text-xs leading-relaxed font-medium">{step.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-16 md:py-32 bg-stone-900 text-white rounded-[2rem] md:rounded-[3.5rem] mx-2 md:mx-4 mb-12 md:mb-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[30vw] h-[30vw] rounded-full bg-orange-500/10 blur-3xl" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <span className="text-[#FF6A39] font-extrabold uppercase tracking-widest text-xs mb-4 block">Resident Feedback</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight mb-10 md:mb-16">Stories from the House.</h2>

            <div className="grid grid-cols-1 gap-8 md:gap-12">
              {portfolio.testimonials.map((t) => (
                <div key={t.id} className="bg-white/[0.03] p-6 sm:p-10 md:p-14 rounded-[1.5rem] md:rounded-[2.5rem] border border-white/5">
                  <svg fill="#FF6A39" viewBox="0 0 24 24" className="w-8 h-8 mb-6 mx-auto opacity-40">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V11H12.017V10C12.017 7.79086 13.8079 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6739 18 19.017 18H17.017V21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 8.89543 2.017 10V11H0.017V10C0.017 7.79086 1.80787 6 4.017 6H7.017C8.67386 6 10.017 7.34315 10.017 9V15C10.017 16.6569 8.67386 18 7.017 18H5.017V21H2.017Z" />
                  </svg>
                  <p className="text-lg md:text-2xl font-medium leading-relaxed italic text-stone-200 mb-8">&ldquo;{t.content}&rdquo;</p>
                  <div className="flex items-center justify-center gap-4 border-t border-white/5 pt-6">
                    {t.image && <img src={t.image} className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-4 ring-[#FF6A39]/30" alt={t.clientName} />}
                    <div className="text-left">
                      <p className="font-extrabold text-white text-sm">{t.clientName}</p>
                      <p className="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest mt-1">{t.clientRole || "Verified Resident"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {portfolio.faqs.length > 0 && (
        <section className="py-16 md:py-32 px-4 sm:px-6 bg-[#FDFBF9] border-t border-stone-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 md:mb-20">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-4 block">Help Center</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">Frequently Asked.</h2>
            </div>
            <div className="bg-white p-5 sm:p-8 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] border border-stone-100 shadow-sm">
              <FaqAccordion faqs={portfolio.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* ── Location ── */}
      {portfolio.locationAddress && (
        <section className="bg-white py-16 md:py-32 px-4 sm:px-6 border-t border-stone-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
              <div className="lg:col-span-5">
                <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-4 block">Neighborhood</span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase mb-6 md:mb-8">Where you&apos;ll be.</h2>
                <div className="h-1.5 w-16 bg-[#FF6A39] rounded-full mb-6 md:mb-8" />
                <p className="text-[#2D2A26] text-lg font-black mb-3 uppercase tracking-widest">{portfolio.studioName}</p>
                <p className="text-stone-400 text-sm leading-relaxed max-w-sm mb-8 font-medium">{portfolio.locationAddress}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(portfolio.locationAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-stone-950 text-white px-5 py-3 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#FF6A39] transition-all"
                >
                  Get Directions
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="h-[280px] sm:h-[350px] md:h-[450px] w-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-stone-100 shadow-2xl">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(portfolio.locationAddress)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Contact Form ── */}
      <section id="contact" className="py-16 md:py-32 bg-[#FAF7F2] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#FF6A39] mb-4 block">Secure Your Space</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none uppercase mb-6 md:mb-8">
              Book a Tour or Room.
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed max-w-sm mb-6 font-medium">
              Leave your details below. Our team will verify sharing availability and coordinate a tour slot with you.
            </p>
          </div>
          <div className="bg-white p-2 rounded-[2rem] md:rounded-[3rem] border border-stone-100 shadow-xl">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-stone-950 text-stone-500 py-12 md:py-16 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
          <div>
            <p className="text-xl md:text-2xl font-black text-white italic tracking-tighter uppercase">{portfolio.studioName}</p>
            <p className="text-[9px] uppercase tracking-widest text-[#FF6A39] font-extrabold mt-1">Managed {portfolio.subCategory || "PG"} Spaces</p>
          </div>

          {portfolio.footerLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-8 gap-y-3">
              {portfolio.footerLinks.map((link: FooterLink) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-stone-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          <p className="text-[9px] uppercase tracking-widest" suppressHydrationWarning>
            © {new Date().getFullYear()} {portfolio.studioName} {portfolio.subCategory || "PG"}
          </p>
        </div>
      </footer>
    </div>
  );
}
