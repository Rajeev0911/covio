"use client";

import { useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { FaqAccordion } from "@/components/portfolio/faq-accordion";
import type { Portfolio, Project, Section, Testimonial, FooterLink, ProcessStep } from "@/types";

interface ThemeProps {
  portfolio: Portfolio & {
    projects: Project[];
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
  if (t.includes("security") || t.includes("cctv") || t.includes("guard") || t.includes("camera") || t.includes("lock") || t.includes("biometric") || t.includes("safe") || t.includes("intercom")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  if (t.includes("park") || t.includes("car") || t.includes("bike") || t.includes("vehicle") || t.includes("garage")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <circle cx="7" cy="15" r="2" />
        <circle cx="17" cy="15" r="2" />
      </svg>
    );
  }
  if (t.includes("gym") || t.includes("fit") || t.includes("workout") || t.includes("health") || t.includes("sport") || t.includes("exercise") || t.includes("clubhouse")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h11M6.5 17.5h11M12 2v20M6.5 6.5A3.5 3.5 0 0 1 3 10M17.5 6.5A3.5 3.5 0 0 0 21 10M6.5 17.5A3.5 3.5 0 0 0 3 14M17.5 17.5A3.5 3.5 0 0 1 21 14" />
      </svg>
    );
  }
  if (t.includes("lounge") || t.includes("common") || t.includes("sofa") || t.includes("play") || t.includes("recreation") || t.includes("tv") || t.includes("game") || t.includes("lobby")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 18v3M20 18v3M19 9h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2M5 9H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2M4 10v4M20 10v4M8 14h8M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M6 5h12v4H6z" />
      </svg>
    );
  }
  if (t.includes("lift") || t.includes("elevator") || t.includes("escalator")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <polyline points="9 10 12 7 15 10" />
        <polyline points="9 14 12 17 15 14" />
      </svg>
    );
  }
  if (t.includes("water") || t.includes("shower") || t.includes("bath") || t.includes("supply") || t.includes("hot") || t.includes("plumb") || t.includes("borewell")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
      </svg>
    );
  }
  if (t.includes("balcony") || t.includes("garden") || t.includes("terrace") || t.includes("view") || t.includes("outdoor") || t.includes("facing") || t.includes("deck")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 14v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6" />
        <path d="M12 2v12M17 7l-5-5-5 5" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function FlatTheme({ portfolio }: ThemeProps) {
  const [toggleStates, setToggleStates] = useState<Record<string, "before" | "after">>({});
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleImage = (projectId: string, state: "before" | "after") => {
    setToggleStates((prev) => ({ ...prev, [projectId]: state }));
  };

  const getWhatsAppLink = (flatTitle?: string) => {
    const phone = portfolio.whatsapp ? portfolio.whatsapp.replace(/\D/g, "") : "";
    const text = flatTitle
      ? `Hi! I am interested in viewing/booking the flat: "${flatTitle}" listed at ${portfolio.studioName}. Please share availability and details.`
      : `Hi! I would like to check available apartment rentals at ${portfolio.studioName}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-[#4F46E5] selection:text-white">

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-base md:text-xl font-black tracking-tight text-white uppercase italic truncate">
              {portfolio.studioName}
            </span>
            <span className="hidden sm:inline bg-indigo-500/10 text-indigo-400 text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full border border-indigo-500/20 flex-shrink-0">
              Premium Flats
            </span>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#listings" className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-white transition-colors">
              View Listings
            </a>
            <a
              href="#contact"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors shadow-lg shadow-indigo-600/20"
            >
              Schedule Site Visit
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#0F172A] border-t border-slate-800 px-4 py-6 flex flex-col gap-4">
            <a href="#listings" onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors py-2">
              View Listings
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-indigo-600 text-white px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-center">
              Schedule Site Visit
            </a>
            {portfolio.whatsapp && (
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="border border-emerald-500 text-emerald-400 px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-center">
                WhatsApp Agent
              </a>
            )}
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <header className="relative pt-24 md:pt-36 pb-16 md:pb-24 bg-[#0F172A] text-white overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/40 via-slate-950 to-slate-950 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="inline-block px-4 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-5 md:mb-6 border border-indigo-500/20">
              Luxury Residential Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 md:mb-8 uppercase">
              Your Next <br />
              <span className="text-indigo-400">Elevated</span> Home.
            </h1>
            <p className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed mb-8 md:mb-10 font-medium">
              {portfolio.bio || "Discover refined residences designed for modern urban living. We offer high-quality, pre-verified flats in premium residential districts with top-tier amenities and hassle-free agreements."}
            </p>

            <div className="grid grid-cols-2 gap-x-6 md:gap-x-8 gap-y-4 mb-8 md:mb-10 border-l border-indigo-500/50 pl-4 md:pl-6">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-extrabold text-indigo-400">Managed by</p>
                <p className="text-xs text-slate-500 font-medium">{portfolio.studioName}</p>
              </div>
              {portfolio.locationAddress && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-indigo-400">Locations</p>
                  <p className="text-xs text-slate-500 font-medium">{portfolio.locationAddress.split(",").pop()?.trim()}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="#listings"
                className="px-6 md:px-8 py-3.5 md:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold uppercase tracking-widest text-xs transition-colors shadow-lg shadow-indigo-600/30 text-center"
              >
                Available Flats
              </a>
              <a
                href="#contact"
                className="px-6 md:px-8 py-3.5 md:py-4 bg-white/5 border border-slate-700 text-slate-300 hover:bg-white/10 hover:text-white rounded-2xl font-bold uppercase tracking-widest text-xs transition-colors text-center"
              >
                Book Inspection
              </a>
            </div>
          </div>

          {/* Right column – hero image */}
          <div className="hidden sm:block lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="aspect-[4/5] bg-slate-800 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative border border-slate-800 max-h-[480px] lg:max-h-none">
              {(portfolio.featuredImage || portfolio.sections[0]?.image) ? (
                <img
                  src={portfolio.featuredImage || portfolio.sections[0].image!}
                  className="w-full h-full object-cover"
                  alt="Premium Living Space"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 italic bg-slate-900">Premium Flat View</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-400 mb-1">Architectural Elegance</span>
                <p className="text-base md:text-lg font-bold text-white">Curated apartments for discerning lifestyles.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Amenities (Dynamic Sections) ── */}
      {portfolio.sections.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-16">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-600 mb-4 block">World Class Facilities</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">Amenities &amp; Features.</h2>
              <div className="h-1 w-16 bg-indigo-600 mx-auto rounded-full mt-5 md:mt-6" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {portfolio.sections.map((section: Section) => {
                const hasImage = !!section.image;
                return (
                  <div
                    key={section.id}
                    className={`group border border-slate-100 rounded-2xl md:rounded-3xl hover:border-indigo-100 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden ${
                      hasImage ? "bg-slate-50" : "bg-slate-50 p-5 md:p-8"
                    }`}
                  >
                    {hasImage ? (
                      <>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                          <img src={section.image!} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={section.title} />
                        </div>
                        <div className="p-5 md:p-8 flex flex-col flex-1">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3 border-l-4 border-indigo-500 pl-3">{section.title}</h3>
                          {section.content && <p className="text-slate-500 text-xs leading-relaxed font-medium">{section.content}</p>}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                          {getSectionIcon(section.title)}
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3">{section.title}</h3>
                        {section.content && <p className="text-slate-500 text-sm leading-relaxed font-medium">{section.content}</p>}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Flat Listings ── */}
      <section id="listings" className="py-16 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-20 gap-4 md:gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-600 mb-3 block">Premium Catalog</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">Available Residences.</h2>
            </div>
            <p className="text-slate-500 text-sm font-medium max-w-sm">
              Explore configurations. Schedule a site visit or view interactive details for pricing and layout specs.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12">
            {portfolio.projects.length > 0 ? (
              portfolio.projects.map((project: Project) => {
                const activeState = toggleStates[project.id] || "after";
                const showToggle = !!(project.beforeImage && project.afterImage);
                const currentImg = (showToggle && activeState === "before") ? project.beforeImage : project.afterImage;

                const customFieldsMap = (project.customFields || {}) as Record<string, string>;
                const findValueByKeys = (keys: string[]) => {
                  const entry = Object.entries(customFieldsMap).find(([k]) => keys.includes(k.toLowerCase()));
                  return entry ? entry[1] : null;
                };

                const bhkVal = findValueByKeys(["bhk", "beds", "bedroom", "bedrooms", "configuration"]) || "Flat";
                const bathsVal = findValueByKeys(["bathrooms", "baths", "bathroom", "washrooms"]);
                const parkingVal = findValueByKeys(["parking", "car parking", "garage"]);
                const areaVal = project.area || findValueByKeys(["area", "size", "sqft"]);

                const mainSpecKeys = ["bhk", "beds", "bedroom", "bedrooms", "configuration", "bathrooms", "baths", "bathroom", "washrooms", "parking", "car parking", "garage", "area", "size", "sqft"];
                const remainingCustomFields = Object.entries(customFieldsMap).filter(([k]) => !mainSpecKeys.includes(k.toLowerCase()));

                return (
                  <div key={project.id} className="group bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between">
                    <div>
                      {/* Image */}
                      <div className="aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] overflow-hidden relative bg-slate-100">
                        {currentImg && (
                          <img
                            src={currentImg}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                            alt={project.title}
                          />
                        )}
                        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                          <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-extrabold text-indigo-600 shadow-sm border border-slate-100">
                            {bhkVal}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4 z-10">
                          <span className="bg-[#0F172A] text-white px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-black shadow-sm">
                            Ready to Move
                          </span>
                        </div>
                        {showToggle && (
                          <div className="absolute bottom-4 left-4 z-10 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl flex gap-1 border border-white/10 shadow-lg">
                            <button
                              onClick={() => toggleImage(project.id, "before")}
                              className={`px-2.5 py-1.5 rounded-lg text-[8px] uppercase tracking-widest font-black transition-all ${
                                activeState === "before" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white"
                              }`}
                            >
                              Before
                            </button>
                            <button
                              onClick={() => toggleImage(project.id, "after")}
                              className={`px-2.5 py-1.5 rounded-lg text-[8px] uppercase tracking-widest font-black transition-all ${
                                activeState === "after" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white"
                              }`}
                            >
                              After
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 md:p-10">
                        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug mb-3 md:mb-4">
                          {project.title}
                        </h3>

                        {project.location && (
                          <div className="flex items-center gap-2 text-slate-400 mb-4 md:mb-6">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold">{project.location}</span>
                          </div>
                        )}

                        {project.overview && (
                          <p className="text-slate-500 text-sm leading-relaxed mb-6 md:mb-8 font-medium">{project.overview}</p>
                        )}

                        {/* Specs bar */}
                        {(areaVal || bhkVal !== "Flat" || bathsVal || parkingVal) && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-100 mb-5 md:mb-6">
                            <div className="text-center sm:border-r sm:border-slate-200/60">
                              <p className="text-[8px] uppercase tracking-widest font-extrabold text-slate-400 mb-1">Area</p>
                              <p className="text-xs font-black text-slate-800">{areaVal || "N/A"}</p>
                            </div>
                            <div className="text-center sm:border-r sm:border-slate-200/60">
                              <p className="text-[8px] uppercase tracking-widest font-extrabold text-slate-400 mb-1">Config</p>
                              <p className="text-xs font-black text-slate-800">{bhkVal}</p>
                            </div>
                            <div className="text-center sm:border-r sm:border-slate-200/60">
                              <p className="text-[8px] uppercase tracking-widest font-extrabold text-slate-400 mb-1">Baths</p>
                              <p className="text-xs font-black text-slate-800">{bathsVal || "N/A"}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-[8px] uppercase tracking-widest font-extrabold text-slate-400 mb-1">Parking</p>
                              <p className="text-xs font-black text-slate-800">{parkingVal || "N/A"}</p>
                            </div>
                          </div>
                        )}

                        {remainingCustomFields.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                            {remainingCustomFields.map(([label, val]) => (
                              <span key={label} className="text-[9px] bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider">
                                {label}: <span className="text-slate-900 font-extrabold">{val}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="p-6 md:p-10 pt-0 mt-auto">
                      <div className="flex items-center justify-between border-t border-slate-100 pt-6 mb-6">
                        <div>
                          <p className="text-[8px] uppercase tracking-widest font-bold text-slate-400">Pricing</p>
                          <p className="text-2xl md:text-3xl font-black text-slate-900">{project.budgetRange || "Call for pricing"}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <a
                          href="#contact"
                          className="py-3.5 md:py-4 bg-[#0F172A] hover:bg-indigo-600 text-white rounded-2xl font-bold uppercase tracking-widest text-[9px] text-center transition-colors"
                        >
                          Book site visit
                        </a>
                        {portfolio.whatsapp && (
                          <a
                            href={getWhatsAppLink(project.title)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-3.5 md:py-4 border border-emerald-500 text-emerald-600 hover:bg-emerald-50 rounded-2xl font-bold uppercase tracking-widest text-[9px] text-center flex items-center justify-center gap-1.5 transition-colors"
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
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-100">
                <p className="text-slate-400 italic">No available flat listings added yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Process Steps ── */}
      {portfolio.processSteps.length > 0 && (
        <section className="py-16 md:py-32 px-4 sm:px-6 bg-slate-900 text-white rounded-[2rem] md:rounded-[3.5rem] mx-2 md:mx-4 mb-12 md:mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[30vw] h-[30vw] rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="max-w-2xl mb-12 md:mb-24">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-400 mb-4 block">Leasing Cycle</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight leading-none uppercase">Our Process.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {portfolio.processSteps.map((step, idx) => (
                <div key={step.id} className="relative group p-6 md:p-8 bg-white/5 border border-white/5 rounded-2xl md:rounded-3xl hover:border-indigo-500/30 transition-all duration-300">
                  <span className="text-[9px] uppercase tracking-wider text-indigo-400 font-black bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full mb-4 md:mb-6 inline-block">
                    Phase {idx + 1}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 tracking-tight text-white">{step.title}</h3>
                  {step.description && <p className="text-slate-400 text-xs leading-relaxed font-medium">{step.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-16 md:py-32 bg-white border-y border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="text-indigo-600 font-extrabold uppercase tracking-widest text-xs mb-4 block">Resident Stories</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight mb-10 md:mb-16">Trusted by Families.</h2>
            <div className="flex flex-col gap-8 md:gap-16">
              {portfolio.testimonials.map((t) => (
                <div key={t.id} className="bg-slate-50 p-6 sm:p-10 md:p-14 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 text-left">
                  <p className="text-lg md:text-2xl font-medium leading-relaxed italic text-slate-700 mb-8">&ldquo;{t.content}&rdquo;</p>
                  <div className="flex items-center gap-4 border-t border-slate-200/60 pt-6">
                    {t.image && <img src={t.image} className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-4 ring-indigo-500/10 flex-shrink-0" alt={t.clientName} />}
                    <div>
                      <p className="font-extrabold text-slate-900 text-sm">{t.clientName}</p>
                      <p className="text-[10px] text-indigo-600 font-extrabold uppercase tracking-widest mt-1">{t.clientRole || "Flat Owner"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQs ── */}
      {portfolio.faqs.length > 0 && (
        <section className="py-16 md:py-32 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 md:mb-20">
              <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-600 mb-4 block">Rental Q&amp;A</span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase">Frequently Asked.</h2>
            </div>
            <div className="bg-white p-5 sm:p-8 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm">
              <FaqAccordion faqs={portfolio.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* ── Location ── */}
      {portfolio.locationAddress && (
        <section className="bg-white py-16 md:py-32 px-4 sm:px-6 border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
              <div className="lg:col-span-5">
                <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-600 mb-4 block">Our Location</span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-none uppercase mb-6 md:mb-8">Visit the property.</h2>
                <div className="h-1.5 w-16 bg-indigo-600 rounded-full mb-6 md:mb-8" />
                <p className="text-[#0F172A] text-lg font-black mb-3 uppercase tracking-widest">{portfolio.studioName}</p>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8 font-medium">{portfolio.locationAddress}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(portfolio.locationAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#0F172A] text-white px-5 py-3 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-indigo-600 transition-all"
                >
                  Get Directions
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="h-[280px] sm:h-[350px] md:h-[450px] w-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-2xl">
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
      <section id="contact" className="py-16 md:py-32 bg-slate-900 text-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-indigo-400 mb-4 block">Reserve Viewing Slot</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none uppercase mb-6 md:mb-8">
              Schedule Site Visit.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6 font-medium">
              Ready to see the property in person? Submit your details to book a physical visit. One of our agents will guide you through the flat layout, utilities, and rental terms.
            </p>
          </div>
          <div className="bg-[#0B0F19] p-2 rounded-[2rem] md:rounded-[3rem] border border-slate-800 shadow-2xl">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-950 text-slate-500 py-12 md:py-16 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
          <div>
            <p className="text-xl md:text-2xl font-black text-white italic tracking-tighter uppercase">{portfolio.studioName}</p>
            <p className="text-[9px] uppercase tracking-widest text-indigo-400 font-extrabold mt-1">Premium Apartment Rentals</p>
          </div>

          {portfolio.footerLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-8 gap-y-3">
              {portfolio.footerLinks.map((link: FooterLink) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-slate-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          <p className="text-[9px] uppercase tracking-widest" suppressHydrationWarning>
            © {new Date().getFullYear()} {portfolio.studioName} Residences
          </p>
        </div>
      </footer>
    </div>
  );
}
