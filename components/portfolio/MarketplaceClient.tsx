"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { PWAInstallButton } from "@/components/ui/PWAInstallButton";

interface PortfolioItem {
  id: string;
  studioName: string;
  slug: string;
  category: string;
  featuredImage: string | null;
  locationAddress: string | null;
  bio?: string | null;
}

interface MarketplaceClientProps {
  portfolios: PortfolioItem[];
}

export function MarketplaceClient({ portfolios }: MarketplaceClientProps) {
  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Spaces"); // "All Spaces", "Interior Design", "PGs", "Luxury Flats", "Physical Spaces"
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modal States
  const [modalType, setModalType] = useState<"property" | "privacy" | "terms" | null>(null);

  // Pre-configured elegant demo cards in case database is empty
  const demoPortfolios: PortfolioItem[] = useMemo(() => [
    {
      id: "demo-1",
      studioName: "Aura & Arch Designers",
      slug: "aura-arch-designers",
      category: "Interior Design",
      featuredImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000",
      locationAddress: "Bandra West, Mumbai",
      bio: "Crafting minimalist, high-end residential interiors with bespoke craftsmanship and organic tones.",
    },
    {
      id: "demo-2",
      studioName: "Olive Living Co-living",
      slug: "olive-living-co-living",
      category: "PG",
      featuredImage: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000",
      locationAddress: "Koramangala, Bengaluru",
      bio: "Premium unisex rooms featuring superfast Wi-Fi, organic meals, weekly housekeeping, and a vibrant community.",
    },
    {
      id: "demo-3",
      studioName: "The Skyline Penthouse",
      slug: "skyline-penthouse",
      category: "Flat",
      featuredImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000",
      locationAddress: "DLF Phase 5, Gurgaon",
      bio: "Ultra-luxury 4 BHK flat offering panoramic skyline views, private elevator, and modular designer kitchen.",
    },
    {
      id: "demo-5",
      studioName: "Nido Premium PG",
      slug: "nido-premium-pg",
      category: "PG",
      featuredImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000",
      locationAddress: "Salt Lake Sector V, Kolkata",
      bio: "Cozy girls' PG with high-tech security, laundry, home-cooked food, and air-conditioned rooms.",
    },
    {
      id: "demo-6",
      studioName: "Elysian Heights Flat",
      slug: "elysian-heights-flat",
      category: "Flat",
      featuredImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000",
      locationAddress: "Jubilee Hills, Hyderabad",
      bio: "Sophisticated 3 BHK premium apartment featuring automation systems, smart locks, and wrap-around balconies.",
    }
  ], []);

  // Merge database portfolios with demo portfolios if DB has no/few items
  const allSpaces = useMemo(() => {
    if (!portfolios || portfolios.length === 0) {
      return demoPortfolios;
    }
    // If DB has some portfolios, combine them so the page is populated
    return [...portfolios, ...demoPortfolios.filter(d => !portfolios.some(p => p.slug === d.slug))];
  }, [portfolios, demoPortfolios]);

  // Extract unique cities from location addresses
  const cities = useMemo(() => {
    const extracted = new Set<string>();
    allSpaces.forEach((space) => {
      if (space.locationAddress) {
        const parts = space.locationAddress.split(",");
        const city = parts[parts.length - 1].trim();
        if (city) extracted.add(city);
      }
    });
    return ["All Cities", ...Array.from(extracted)];
  }, [allSpaces]);

  // Filter listings based on category, city, and search query
  const filteredSpaces = useMemo(() => {
    return allSpaces.filter((space) => {
      // Category Filter Mapping
      // Database types: "Interior Design", "PG", "Flat"
      // UI selection: "All Spaces", "Interior Design", "PGs", "Luxury Flats"
      if (selectedCategory !== "All Spaces") {
        if (selectedCategory === "Interior Design" && space.category !== "Interior Design") {
          return false;
        }
        if (selectedCategory === "PGs" && space.category !== "PG") {
          return false;
        }
        if (selectedCategory === "Luxury Flats" && space.category !== "Flat") {
          return false;
        }
        if (selectedCategory === "Physical Spaces" && space.category !== "General") {
          return false;
        }
      }

      // City Filter
      if (selectedCity !== "All Cities") {
        const hasCity = space.locationAddress?.toLowerCase().includes(selectedCity.toLowerCase());
        if (!hasCity) return false;
      }

      // Search Query
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesName = space.studioName.toLowerCase().includes(query);
        const matchesLocation = space.locationAddress?.toLowerCase().includes(query);
        const matchesCategory = space.category.toLowerCase().includes(query);
        const matchesBio = space.bio?.toLowerCase().includes(query);
        if (!matchesName && !matchesLocation && !matchesCategory && !matchesBio) {
          return false;
        }
      }

      return true;
    });
  }, [allSpaces, selectedCategory, selectedCity, searchQuery]);

  // Prevent background scroll when modal is active
  useEffect(() => {
    if (modalType !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalType]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1E293B] antialiased selection:bg-[#A79277]/20 selection:text-[#A79277]">
      {/* ── Header ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FDFDFD]/90 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-[1600px] mx-auto">
          <div className="flex items-center gap-12">
            <Link href="/" className="font-display text-2xl font-bold tracking-tighter uppercase italic text-slate-800 hover:opacity-90 transition-opacity">
              Studyo<span className="text-[#A79277]">.</span>space
            </Link>
            
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              {["All Spaces", "Interior Design", "PGs", "Luxury Flats", "Physical Spaces"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-[10px] uppercase tracking-[0.25em] font-bold py-2 px-3 transition-all rounded-lg ${
                    selectedCategory === cat
                      ? "text-slate-900 bg-slate-50"
                      : "text-slate-400 hover:text-slate-700 hover:bg-slate-50/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* <button
              onClick={() => setModalType("property")}
              className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 hover:text-[#A79277] transition-colors"
            >
              Add Your Space
            </button> */}
            <Link href="/login" className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 hover:text-slate-800 transition-colors">
              Sign in
            </Link>
            <PWAInstallButton />
            <Link
              href="/login"
              className="bg-slate-900 text-white text-[10px] uppercase tracking-[0.2em] font-bold px-6 py-3.5 rounded-xl hover:bg-[#A79277] active:scale-95 transition-all shadow-sm shadow-slate-900/10 hover:shadow-lg"
            >
              List Your Space
            </Link>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-950 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-[#FDFDFD] px-6 py-6 space-y-5 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-2">
              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-2">Space Types</span>
              {["All Spaces", "Interior Design", "PGs", "Luxury Flats", "Physical Spaces"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-xs uppercase tracking-wider font-bold py-3.5 px-4 rounded-xl transition-all ${
                    selectedCategory === cat
                      ? "text-slate-900 bg-slate-100/70"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <hr className="border-slate-100" />

            <div className="flex flex-col gap-3">
              {/* <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalType("property");
                }}
                className="w-full text-center text-xs uppercase tracking-wider font-bold py-3.5 border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Add Your Space
              </button> */}
              <Link
                href="/login"
                className="w-full text-center text-xs uppercase tracking-wider font-bold py-3.5 bg-slate-900 text-white rounded-xl hover:bg-[#A79277] transition-all"
              >
                List Your Space
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ── Main Content Area ── */}
      <main className="pt-28 md:pt-36 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto space-y-12">
        {/* ── Hero / Filter Controls Section ── */}
        <header className="space-y-8 max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-none">
            Find and explore <br className="hidden sm:block" />
            <span className="italic font-light text-[#A79277]">extraordinary</span> spaces.
          </h1>

          {/* Search, City & Reset Row */}
          <div className="flex flex-col lg:flex-row gap-4 pt-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search spaces by name, city, design type, features..."
                className="w-full bg-slate-50/70 border border-slate-200 p-4.5 pl-12 pr-10 rounded-2xl text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-[#A79277]/20 focus:border-[#A79277] focus:bg-white transition-all text-slate-800"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>

            {/* Filters Group */}
            <div className="flex gap-4">
              {/* City Dropdown */}
              <div className="relative min-w-[150px] flex-1 lg:flex-initial">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full appearance-none bg-slate-50/70 border border-slate-200 px-5 py-4.5 pr-10 rounded-2xl text-xs uppercase tracking-widest font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#A79277]/20 focus:border-[#A79277] focus:bg-white transition-all cursor-pointer"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
              </div>

              {/* Reset Filters Option */}
              {(selectedCategory !== "All Spaces" || selectedCity !== "All Cities" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All Spaces");
                    setSelectedCity("All Cities");
                    setSearchQuery("");
                  }}
                  className="bg-slate-50 border border-slate-200 px-6 py-4.5 rounded-2xl text-xs uppercase tracking-widest font-bold text-[#A79277] hover:bg-slate-100 transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs / Pills (Mobile-scrollable) */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-none">
            {["All Spaces", "Interior Design", "PGs", "Luxury Flats", "Physical Spaces"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border ${
                  selectedCategory === cat
                    ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10"
                    : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Listings Counter */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">
            Showing {filteredSpaces.length} {filteredSpaces.length === 1 ? "Space" : "Spaces"}
          </span>
        </div>

        {/* ── Space Grid & Custom Cards ── */}
        {filteredSpaces.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredSpaces.map((space) => {
              // Custom details per category
              const isPG = space.category === "PG";
              const isFlat = space.category === "Flat";
              const isID = space.category === "Interior Design";
              const isGeneral = space.category === "General";

              return (
                <Link key={space.id} href={`/space/${space.slug}`} className="group block">
                  <div className="h-full bg-white rounded-[2rem] border border-slate-100 overflow-hidden flex flex-col transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/60 hover:-translate-y-1.5">
                    {/* Card Thumbnail */}
                    <div className="aspect-[4/3] w-full bg-slate-50 relative overflow-hidden">
                      <img
                        src={space.featuredImage || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000"}
                        alt={space.studioName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                        loading="lazy"
                      />
                      
                      {/* Floating Category Badge */}
                      <div className="absolute top-5 left-5">
                        <span className={`px-3 py-1.5 rounded-full text-[8px] uppercase tracking-widest font-black backdrop-blur-md shadow-sm border ${
                          isPG 
                            ? "bg-amber-500/90 text-white border-amber-400/20"
                            : isFlat
                            ? "bg-indigo-600/90 text-white border-indigo-400/20"
                            : isGeneral
                            ? "bg-emerald-600/90 text-white border-emerald-400/20"
                            : "bg-slate-900/90 text-white border-slate-700/20"
                        }`}>
                          {space.category === "PG" ? "PG / Hostels" : space.category === "Flat" ? "Flat / Apartments" : space.category === "General" ? "Physical Space" : "Interior Design"}
                        </span>
                      </div>

                      {/* Hover Arrow Overlay */}
                      <div className="absolute bottom-5 right-5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </div>
                    </div>

                    {/* Card Meta Content */}
                    <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-slate-800 group-hover:text-[#A79277] transition-colors leading-snug">
                          {space.studioName}
                        </h3>
                        
                        {space.bio && (
                          <p className="text-slate-400 text-xs line-clamp-2 font-normal leading-relaxed">
                            {space.bio}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-slate-500">
                        {/* Location Details */}
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="text-[10px] uppercase tracking-widest font-bold truncate max-w-[130px]">
                            {space.locationAddress?.split(",").pop() || "Global"}
                          </span>
                        </div>

                        {/* Custom tags/highlights per category */}
                        <div className="text-[8px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded bg-slate-50 text-slate-400 group-hover:bg-[#A79277]/10 group-hover:text-[#A79277] transition-all">
                          {isPG ? "Hostel Units" : isFlat ? "Luxury Units" : isGeneral ? "Physical Space" : "Design Studio"}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          /* Empty Search/Filter State */
          <div className="py-24 text-center glass-card bg-slate-50/50 border border-slate-100 max-w-xl mx-auto rounded-3xl p-8 space-y-4">
            <svg className="w-12 h-12 mx-auto text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h4 className="font-display text-2xl font-bold text-slate-800">No spaces match your filters</h4>
            <p className="text-slate-400 text-xs max-w-sm mx-auto font-normal">
              Try adjusting your search query, selecting another category, or selecting "All Cities" in the location selector.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All Spaces");
                setSelectedCity("All Cities");
                setSearchQuery("");
              }}
              className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 rounded-xl hover:bg-[#A79277] transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="py-20 px-6 md:px-12 bg-slate-950 text-slate-500 border-t border-slate-900">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-2">
            <span className="font-display text-3xl font-bold tracking-tighter text-slate-200 block uppercase italic">
              Studyo<span className="text-[#A79277]">.</span>space
            </span>
            <p className="text-[9px] uppercase tracking-[0.4em] font-extrabold text-slate-500">
              The Premium Marketplace for Extraordinary Spaces
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {/* <button
              onClick={() => setModalType("property")}
              className="text-[9px] uppercase tracking-[0.25em] font-bold hover:text-slate-350 hover:underline underline-offset-4 decoration-[#A79277] transition-colors"
            >
              Add Your Space
            </button> */}
            <button
              onClick={() => setModalType("privacy")}
              className="text-[9px] uppercase tracking-[0.25em] font-bold hover:text-slate-350 hover:underline underline-offset-4 decoration-[#A79277] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setModalType("terms")}
              className="text-[9px] uppercase tracking-[0.25em] font-bold hover:text-slate-350 hover:underline underline-offset-4 decoration-[#A79277] transition-colors"
            >
              Terms of Service
            </button>
          </div>

          <p className="text-[9px] uppercase tracking-widest opacity-40 font-bold">
            © {new Date().getFullYear()} Studyo International. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── Modals & Drawers ── */}
      {modalType !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setModalType(null)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300"
          />
          
          {/* Modal Container */}
          <div className="bg-[#FDFDFD] relative w-full max-w-xl max-h-[85vh] rounded-[2rem] border border-slate-100 overflow-hidden shadow-2xl flex flex-col z-10 animate-in zoom-in-95 duration-300">
            {/* Header */}
            <div className="flex justify-between items-center px-8 py-6 border-b border-slate-100">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-800">
                {modalType === "property" && "Add Your Space / Business"}
                {modalType === "privacy" && "Privacy Policy"}
                {modalType === "terms" && "Terms of Service"}
              </h3>
              
              <button
                onClick={() => setModalType(null)}
                className="p-2 text-slate-400 hover:text-slate-800 transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-8 overflow-y-auto space-y-6 text-sm text-slate-500 font-normal leading-relaxed">
              {modalType === "property" && (
                <div className="space-y-6">
                  <p>
                    Are you a PG owner, flat manager, or luxury interior designer looking to list your space on Studyo.space?
                  </p>
                  
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-[#A79277]">Why list with Studyo?</h4>
                    <ul className="space-y-2.5 text-xs">
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        <span>Interactive 3D-feel project portfolio displays</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        <span>Integrated resident booking lead forms</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        <span>Premium minimalist themes for each specific category</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-slate-150">
                    <Link
                      href="/login"
                      onClick={() => setModalType(null)}
                      className="flex-1 text-center bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold py-4 rounded-xl hover:bg-[#A79277] transition-all"
                    >
                      Get Started Now
                    </Link>
                    <button
                      onClick={() => setModalType(null)}
                      className="px-6 py-4 text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-800 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

              {modalType === "privacy" && (
                <div className="space-y-4 text-xs">
                  <h4 className="font-bold text-slate-700">1. Data We Collect</h4>
                  <p>
                    We collect personal information that you provide to us directly, such as your name, email address, password, phone number, and space profile details.
                  </p>
                  <h4 className="font-bold text-slate-700">2. How We Use Data</h4>
                  <p>
                    Your data is used to customize your space's landing page, deliver booking lead reports, manage authentication sessions, and send verified user lead notifications.
                  </p>
                  <h4 className="font-bold text-slate-700">3. Data Sharing & Security</h4>
                  <p>
                    Studyo.space never sells your information. Lead submissions are routed strictly to the designated space manager of the respective listing.
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => setModalType(null)}
                      className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 rounded-xl hover:bg-[#A79277] transition-all"
                    >
                      I Understand
                    </button>
                  </div>
                </div>
              )}

              {modalType === "terms" && (
                <div className="space-y-4 text-xs">
                  <h4 className="font-bold text-slate-700">1. Acceptance of Terms</h4>
                  <p>
                    By accessing or using the Studyo.space marketplace, you agree to comply with and be bound by these terms.
                  </p>
                  <h4 className="font-bold text-slate-700">2. Listings & Profiles</h4>
                  <p>
                    Space managers are fully responsible for updating, validating, and ensuring the accuracy of information, pricing, rooms, or studio services published on their pages.
                  </p>
                  <h4 className="font-bold text-slate-700">3. Limitation of Liability</h4>
                  <p>
                    Studyo.space provides lead forms as a connection tool and is not liable for transactions, agreements, rentals, or designs finalized between renters and listings.
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => setModalType(null)}
                      className="bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 rounded-xl hover:bg-[#A79277] transition-all"
                    >
                      I Agree
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
