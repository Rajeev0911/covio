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

export function FlatTheme({ portfolio }: ThemeProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* ── Modern Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <span className="text-2xl font-black tracking-tighter uppercase italic">
          {portfolio.studioName}
        </span>
        <div className="flex items-center gap-6">
          <a
            href="#contact"
            className="bg-indigo-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            Check Availability
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <header className="pt-32 pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                Premium Flat Collections
              </span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8">
                Your Next<br />
                <span className="text-indigo-600">Elevated</span> Home.
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl mb-10">
                {portfolio.bio}
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-slate-200 rounded-[3rem] overflow-hidden shadow-2xl">
                {portfolio.sections[0]?.image ? (
                  <img src={portfolio.sections[0].image} className="w-full h-full object-cover" alt="Hero" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 italic">Premium Living Space</div>
                )}
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-xl hidden md:block">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">100+</div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-tighter">Happy Residents</p>
                    <p className="text-[10px] text-slate-400">In premium locations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Amenities/Sections ── */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Unmatched Comfort.</h2>
            <div className="h-1.5 w-24 bg-indigo-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolio.sections.map((section, idx) => (
              <div key={section.id} className="group p-8 bg-slate-50 rounded-[2.5rem] hover:bg-indigo-600 hover:text-white transition-all duration-500 shadow-sm">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  🏠
                </div>
                <h3 className="text-2xl font-bold mb-4">{section.title}</h3>
                <p className="text-slate-500 group-hover:text-indigo-100 leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flat Listings (using projects) ── */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-black tracking-tight mb-4">Available Flats.</h2>
              <p className="text-slate-500 font-medium">Explore our curated selection of modern residences.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {portfolio.projects.map((project) => (
              <div key={project.id} className="group bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={project.afterImage || ""} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={project.title} />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {project.budgetRange || "Premium"}
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-3xl font-black mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <span className="px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-bold uppercase">{project.area}</span>
                    <span className="px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-bold uppercase">{project.location}</span>
                    {project.customFields && Object.entries(project.customFields as Record<string, string>).map(([label, val]) => (
                      <span key={label} className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase">
                        {label}: {val}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-600 mb-10 line-clamp-2">{project.overview}</p>
                  <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-32 bg-indigo-600">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-12">
            Find Your Home.
          </h2>
          <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl text-left">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      <footer className="py-20 bg-slate-950 text-slate-500 text-center">
         <p className="text-3xl font-black text-white mb-8 italic">{portfolio.studioName}</p>
         <div className="flex justify-center gap-8 mb-12">
           {portfolio.instagram && <a href="#" className="hover:text-white transition-colors">Instagram</a>}
           {portfolio.linkedin && <a href="#" className="hover:text-white transition-colors">LinkedIn</a>}
         </div>
         <p className="text-[10px] uppercase tracking-[0.5em]">© {new Date().getFullYear()} {portfolio.studioName}</p>
      </footer>
    </div>
  );
}
