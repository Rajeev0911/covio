"use client";

import { useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { FaqAccordion } from "@/components/portfolio/faq-accordion";
import type { Portfolio, Space, Section, Testimonial, FooterLink, ProcessStep } from "@/types";
import { 
  MapPin, 
  ArrowUpRight, 
  Check,
  Zap,
  Coffee,
  Utensils,
  Wifi,
  Users,
  MessageSquare,
  ChevronRight,
  Plus
} from "lucide-react";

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

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

function getTechnicalIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("wifi")) return <Wifi className="w-5 h-5 stroke-[1.2]" />;
  if (t.includes("coffee") || t.includes("cafe")) return <Coffee className="w-5 h-5 stroke-[1.2]" />;
  if (t.includes("food") || t.includes("restaurant")) return <Utensils className="w-5 h-5 stroke-[1.2]" />;
  if (t.includes("community") || t.includes("people")) return <Users className="w-5 h-5 stroke-[1.2]" />;
  if (t.includes("power") || t.includes("zap")) return <Zap className="w-5 h-5 stroke-[1.2]" />;
  return <Check className="w-5 h-5 stroke-[1.2]" />;
}

export function GeneralTheme({ portfolio }: ThemeProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const getWhatsAppLink = (itemTitle?: string) => {
    const phone = portfolio.whatsapp ? portfolio.whatsapp.replace(/\D/g, "") : "";
    const text = itemTitle
      ? `Requesting info for: "${itemTitle}" at ${portfolio.studioName}.`
      : `General inquiry for ${portfolio.studioName}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-[#0071E3] selection:text-white antialiased">
      
      {/* ── Apple-style Global Nav ── */}
      <nav className="sticky top-0 z-50 bg-[#F5F5F7]/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-[1600px] mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-lg font-semibold tracking-tight uppercase tracking-[0.1em]">{portfolio.studioName}</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-[12px] font-medium text-[#1D1D1F]/60 hover:text-[#0071E3] transition-colors">About</a>
            <a href="#spaces" className="text-[12px] font-medium text-[#1D1D1F]/60 hover:text-[#0071E3] transition-colors">Explore</a>
            <a href="#contact" className="bg-[#1D1D1F] text-white px-4 py-1.5 rounded-full text-[12px] font-medium hover:bg-[#424245] transition-all">
              Inquire
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
            <div className="space-y-1.5">
              <div className="w-6 h-0.5 bg-black" />
              <div className="w-6 h-0.5 bg-black" />
            </div>
          </button>
        </div>
      </nav>

      {/* ── Cinematic Hero ── */}
      <header className="py-12 md:py-24 px-6 overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col items-center text-center mb-16 md:mb-24">
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#86868B] mb-4">
              {portfolio.category} • {portfolio.subCategory || "Presence"}
            </span>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 max-w-5xl leading-tight">
              {portfolio.studioName}.
            </h1>
            <p className="text-xl md:text-2xl text-[#86868B] font-medium max-w-2xl leading-relaxed">
              {portfolio.bio || "Crafting digital presence for physical excellence. Explore our curated spaces and premium services."}
            </p>
          </div>

          {/* Large-scale Visual Block */}
          <div className="relative w-full bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-black/5">
            {portfolio.featuredImage ? (
              <img src={portfolio.featuredImage} className="w-full h-auto object-contain" alt={portfolio.studioName} />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-zinc-100">
                <span className="text-sm font-medium text-zinc-400">Cinematic View</span>
              </div>
            )}
            {/* Meta Overlay */}
            <div className="absolute bottom-10 left-10 hidden lg:flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Located in</span>
                <span className="text-sm font-semibold text-white">{portfolio.locationAddress || "Global"}</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <a href="#spaces" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white hover:text-[#0071E3] transition-colors">
                Explore Space <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Technical Overview / Amenities ── */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1 p-10 bg-white rounded-[2rem] border border-black/5 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-4">Built for Experience.</h2>
                <p className="text-sm font-medium text-[#86868B] leading-relaxed">
                  Every aspect of our space is digitally mapped and physically refined for quality.
                </p>
              </div>
              <div className="mt-12 flex flex-col gap-6">
                 {portfolio.whatsapp && (
                    <a href={getWhatsAppLink()} target="_blank" className="flex items-center justify-between text-[12px] font-bold uppercase tracking-widest hover:text-[#0071E3] transition-colors">
                      Direct Messaging <MessageSquare className="w-4 h-4" />
                    </a>
                 )}
                 <a href="#contact" className="flex items-center justify-between text-[12px] font-bold uppercase tracking-widest hover:text-[#0071E3] transition-colors">
                    Booking Inquiries <ChevronRight className="w-4 h-4" />
                 </a>
              </div>
            </div>

            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {portfolio.sections.map((section) => (
                <div key={section.id} className="p-10 bg-white rounded-[2rem] border border-black/5 hover:shadow-xl transition-shadow duration-500">
                  <div className="text-[#0071E3] mb-8">
                    {getTechnicalIcon(section.title)}
                  </div>
                  <h3 className="text-lg font-bold mb-4">{section.title}</h3>
                  <p className="text-sm font-medium text-[#86868B] leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Full Width Space Showcase ── */}
      <section id="spaces" className="py-24 px-6 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex justify-between items-end mb-20 border-b border-black/5 pb-12">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0071E3] mb-4 block">Featured Entries</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Our Spaces.</h2>
            </div>
            <p className="hidden md:block text-[#86868B] font-medium text-lg max-w-sm">
              Discover our physical presence and explore our curated environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-32">
            {portfolio.spaces.map((space, idx) => (
              <div key={space.id} className="group flex flex-col">
                <div className="aspect-[16/10] bg-[#F5F5F7] rounded-[2.5rem] overflow-hidden relative shadow-sm group-hover:shadow-2xl transition-all duration-700 border border-black/5">
                  <div className={`grid grid-cols-1 ${space.gallery.length === 2 ? 'grid-cols-2' : space.gallery.length >= 3 ? 'grid-cols-3' : ''} h-full w-full`}>
                    {space.gallery.map((url, i) => (
                      <img key={i} src={url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" alt={space.title} />
                    ))}
                    {space.gallery.length === 0 && (
                      <div className="w-full h-full flex items-center justify-center text-zinc-400 italic">No images</div>
                    )}
                  </div>
                  <div className="absolute top-8 left-8">
                    <span className="bg-white/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-black/5">
                      {space.area || "Premium"}
                    </span>
                  </div>
                </div>
                <div className="pt-10">
                   <div className="flex items-center gap-4 text-[#86868B] text-[12px] font-bold uppercase tracking-widest mb-6">
                     <span>{space.location || "Site A"}</span>
                     <div className="w-1 h-1 bg-black/10 rounded-full" />
                     <span className="text-[#0071E3]">{space.budgetRange || "Flexible"}</span>
                     {space.year && (
                       <>
                         <div className="w-1 h-1 bg-black/10 rounded-full" />
                         <span>{space.year}</span>
                       </>
                     )}
                   </div>
                   <h3 className="text-3xl font-bold tracking-tight mb-6">{space.title}</h3>
                   
                   {space.overview && <p className="text-[#86868B] font-medium leading-relaxed mb-6 max-w-lg">{space.overview}</p>}

                   <div className="flex flex-col gap-4 mb-8">
                      {space.services && (
                        <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-500 uppercase tracking-tight">
                          <span className="text-[#0071E3]">Amenities:</span> {space.services}
                        </div>
                      )}
                      {space.goals && <p className="text-xs text-zinc-400"><span className="font-bold text-zinc-800 uppercase mr-2">Goal:</span> {space.goals}</p>}
                      {space.challenges && <p className="text-xs text-zinc-400"><span className="font-bold text-zinc-800 uppercase mr-2">Note:</span> {space.challenges}</p>}
                      
                      {space.customFields && Object.entries(space.customFields as Record<string, string>).length > 0 && (
                        <div className="flex flex-wrap gap-3 pt-4 border-t border-black/5">
                          {Object.entries(space.customFields as Record<string, string>).map(([label, val]) => (
                            <div key={label} className="flex flex-col">
                              <span className="text-[8px] font-black uppercase text-zinc-400 tracking-widest">{label}</span>
                              <span className="text-[11px] font-bold text-zinc-800 uppercase">{val}</span>
                            </div>
                          ))}
                        </div>
                      )}
                   </div>

                   <div className="flex items-center gap-8">
                     <a href={getWhatsAppLink(space.title)} target="_blank" className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#0071E3] group/link">
                        Inquire Details <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                     </a>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience Quotes ── */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {portfolio.testimonials.map((t) => (
                <div key={t.id} className="p-12 bg-white rounded-[2rem] border border-black/5">
                  <p className="text-xl font-medium leading-relaxed text-[#1D1D1F] mb-12">&ldquo;{t.content}&rdquo;</p>
                  <div className="flex items-center gap-4">
                    {t.image && <img src={t.image} className="w-10 h-10 rounded-full object-cover" alt={t.clientName} />}
                    <div>
                      <p className="font-bold text-sm tracking-tight">{t.clientName}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#86868B]">{t.clientRole}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Contact Section (Minimalist Spec Form) ── */}
      <section id="contact" className="py-24 px-6 border-t border-black/5 bg-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 pt-4">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-10">Connect.</h2>
            <p className="text-xl text-[#86868B] font-medium leading-relaxed mb-16">
              Inquire for access, coordinate site visits, or request technical specifications for our locations.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#86868B] mb-4">Location</p>
                <p className="text-lg font-bold leading-tight">{portfolio.locationAddress || "Verified Address"}</p>
              </div>
              <div className="space-y-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#86868B] mb-4">Identity</p>
                <div className="flex gap-6">
                  {portfolio.whatsapp && (
                    <a href={getWhatsAppLink()} target="_blank" className="hover:text-[#0071E3] transition-colors"><MessageSquare className="w-6 h-6 stroke-[1.5]" /></a>
                  )}
                  {portfolio.instagram && (
                    <a href={portfolio.instagram} target="_blank" className="hover:text-[#0071E3] transition-colors"><InstagramIcon /></a>
                  )}
                  {portfolio.linkedin && (
                    <a href={portfolio.linkedin} target="_blank" className="hover:text-[#0071E3] transition-colors"><LinkedinIcon /></a>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 bg-[#F5F5F7] p-8 md:p-16 rounded-[3rem] border border-black/5">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 px-6 bg-[#F5F5F7] border-t border-black/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <p className="text-sm font-bold uppercase tracking-widest">{portfolio.studioName}</p>
            <div className="flex gap-8">
              {portfolio.footerLinks.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-[#86868B] hover:text-[#0071E3] transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#86868B]">© {new Date().getFullYear()} MintSpace Space Registry</p>
        </div>
      </footer>
    </div>
  );
}
