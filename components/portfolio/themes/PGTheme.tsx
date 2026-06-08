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

export function PGTheme({ portfolio }: ThemeProps) {
  return (
    <div className="min-h-screen bg-orange-50/30 text-stone-800 font-sans">
      {/* ── Community Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-white border-b-4 border-orange-500 shadow-sm">
        <span className="text-xl font-extrabold tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xs">PG</div>
          {portfolio.studioName}
        </span>
        <div className="flex items-center gap-4">
          <a
            href={`https://wa.me/${portfolio.whatsapp?.replace(/\D/g, "")}`}
            className="bg-green-500 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-green-600 transition-all flex items-center gap-2"
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <header className="pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 text-stone-900 leading-none">
            {portfolio.subCategory || "Co-living"} <br/>Made <span className="text-orange-500 underline decoration-orange-200 underline-offset-8">Better</span>.
          </h1>
          <p className="text-xl text-stone-500 max-w-2xl leading-relaxed mb-12 font-medium">
             {portfolio.bio}
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="px-8 py-4 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-transform">Book a Room</a>
            <a href="#projects" className="px-8 py-4 bg-white border-2 border-stone-200 rounded-2xl font-bold uppercase tracking-widest hover:bg-stone-50 transition-colors">View PG</a>
          </div>
        </div>
      </header>

      {/* ── Visual Banner ── */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto h-[500px] rounded-[3rem] overflow-hidden shadow-2xl relative">
           {portfolio.sections[0]?.image ? (
             <img src={portfolio.sections[0].image} className="w-full h-full object-cover" alt="Community" />
           ) : (
             <div className="w-full h-full bg-orange-100" />
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
             <div className="text-white">
               <p className="text-sm font-bold uppercase tracking-[0.3em] mb-2 opacity-80">More than a room</p>
               <h2 className="text-4xl font-black">Join our vibrant community.</h2>
             </div>
           </div>
        </div>
      </section>

      {/* ── Features/Amenities ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {portfolio.sections.map((section) => (
              <div key={section.id} className="border-l-4 border-orange-500 pl-8">
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{section.title}</h3>
                <p className="text-stone-500 leading-relaxed font-medium">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Rooms (Projects) ── */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black mb-16 flex items-center gap-4">
            Available Rooms <div className="h-1 flex-1 bg-stone-100" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolio.projects.map((project) => (
              <div key={project.id} className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-xl transition-shadow border border-stone-100">
                <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6">
                  <img src={project.afterImage || ""} className="w-full h-full object-cover" alt={project.title} />
                </div>
                <div className="px-4 pb-4">
                  <p className="text-orange-500 font-black text-sm uppercase mb-2">{project.budgetRange}</p>
                  <h3 className="text-2xl font-black mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-[10px] bg-stone-100 px-3 py-1 rounded-full font-bold uppercase">{project.location}</span>
                    <span className="text-[10px] bg-stone-100 px-3 py-1 rounded-full font-bold uppercase">{project.area}</span>
                    {project.customFields && Object.entries(project.customFields as Record<string, string>).map(([label, val]) => (
                      <span key={label} className="text-[10px] bg-orange-50 text-orange-600 px-3 py-1 rounded-full font-bold uppercase">
                        {label}: {val}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-orange-100">Contact Host</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-32 bg-stone-900 text-white rounded-[4rem] mx-4 mb-32 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-orange-500 font-black uppercase tracking-widest text-xs mb-8 block">Member Stories</span>
          <div className="relative">
            {portfolio.testimonials.map((t) => (
              <div key={t.id} className="mb-20 last:mb-0">
                <p className="text-3xl font-medium italic mb-8">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center justify-center gap-4">
                  {t.image && <img src={t.image} className="w-12 h-12 rounded-full object-cover" alt={t.clientName} />}
                  <div className="text-left">
                    <p className="font-bold">{t.clientName}</p>
                    <p className="text-xs text-stone-500 font-bold uppercase tracking-widest">{t.clientRole}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-white p-12 md:p-20 rounded-[3rem] shadow-2xl shadow-orange-100 border-t-8 border-orange-500">
          <div className="mb-12">
            <h2 className="text-5xl font-black tracking-tighter mb-4">Start Your Stay.</h2>
            <p className="text-stone-500 font-medium">Fill out the form below and we&apos;ll get back to you within 24 hours.</p>
          </div>
          <LeadForm portfolioId={portfolio.id} />
        </div>
      </section>

      <footer className="py-20 text-center">
        <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px]">Managed by {portfolio.studioName}</p>
      </footer>
    </div>
  );
}
