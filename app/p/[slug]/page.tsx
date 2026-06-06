import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/lead-form";
import type { Project, Section, Testimonial, Faq, FooterLink } from "@/types";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
    include: { 
      projects: { orderBy: { createdAt: "desc" } },
      sections: { orderBy: { order: "asc" } },
      testimonials: { orderBy: { order: "asc" } },
      faqs: { orderBy: { order: "asc" } },
      footerLinks: { orderBy: { order: "asc" } },
    },
  });

  if (!portfolio) notFound();

  return (
    <div className="min-h-screen bg-[#fcfcfb]">
      {/* Friendly Header */}
      <header className="pt-40 pb-32 px-10 max-w-full flex flex-col items-center text-center bg-white">
        <div className="max-w-4xl">
          <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-8 block font-bold">About Me</span>
          <h1 className="font-display text-[10vw] md:text-[8vw] font-bold text-slate-800 mb-4 tracking-tighter leading-[0.8] animate-fade-in">
            {portfolio.studioName}<span className="text-slate-200">.</span>
          </h1>
          <div className="max-w-2xl mt-8 mx-auto">
            <p className="text-lg text-slate-500 leading-relaxed font-medium tracking-wide italic">{portfolio.bio}</p>
          </div>
        </div>
        
        {/* Social Links */}
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 mt-20 border-t border-slate-100 pt-10 w-full max-w-4xl">
          {portfolio.instagram && (
            <a 
              href={portfolio.instagram.startsWith('http') ? portfolio.instagram : `https://${portfolio.instagram}`} 
              target="_blank" 
              className="text-[11px] text-slate-400 hover:text-slate-900 tracking-[0.4em] uppercase font-bold transition-all"
            >
              Instagram
            </a>
          )}
          {portfolio.linkedin && (
            <a 
              href={portfolio.linkedin.startsWith('http') ? portfolio.linkedin : `https://${portfolio.linkedin}`} 
              target="_blank" 
              className="text-[11px] text-slate-400 hover:text-slate-900 tracking-[0.4em] uppercase font-bold transition-all"
            >
              LinkedIn
            </a>
          )}
          {portfolio.whatsapp && (
            <a href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`} target="_blank" className="text-[11px] text-slate-400 hover:text-slate-900 tracking-[0.4em] uppercase font-bold transition-all">
              WhatsApp
            </a>
          )}
        </div>
      </header>

      {/* Custom Sections */}
      {portfolio.sections.length > 0 && (
        <section className="py-40 px-10 bg-[#f9fafb]">
          <div className="max-w-[1400px] mx-auto flex flex-col items-center gap-32">
            {portfolio.sections.map((section: Section) => (
              <div key={section.id} className="max-w-5xl w-full flex flex-col md:flex-row gap-16 items-center md:items-start text-center md:text-left">
                {section.image && (
                  <div className="w-full md:w-[40%] aspect-[4/5] rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm shrink-0">
                    <img src={section.image} alt={section.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 flex flex-col justify-center h-full pt-4">
                  <span className="text-[10px] uppercase tracking-[0.6em] text-slate-300 mb-6 block font-bold">Context</span>
                  <h2 className="font-display text-5xl md:text-6xl font-bold text-slate-800 mb-8 tracking-tight leading-tight">{section.title}</h2>
                  <div className="text-slate-500 text-lg leading-relaxed whitespace-pre-wrap font-medium">
                    {section.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {portfolio.projects.length > 0 && (
        <section className="py-40 px-10 bg-[#fffdfa]">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-24">
               <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-4 block font-bold">Portfolio</span>
               <h2 className="font-display text-7xl font-bold text-slate-800 tracking-tighter">Selected Works</h2>
            </div>
            <div className="flex flex-col gap-40">
              {portfolio.projects.map((project: Project, idx: number) => (
                <div key={project.id} className="flex flex-col gap-16 group items-center">
                  {/* Image Grid */}
                  <div className="w-full overflow-hidden rounded-[3.5rem] bg-white shadow-xl shadow-slate-200/50 border border-slate-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-slate-100">
                      {project.beforeImage && (
                        <div className="aspect-[16/10] relative overflow-hidden bg-white">
                          <img
                            src={project.beforeImage}
                            alt="Before"
                            className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105"
                          />
                          <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md text-slate-800 px-5 py-2 rounded-full text-[9px] uppercase tracking-[0.4em] font-bold border border-slate-100 shadow-sm">Before</div>
                        </div>
                      )}
                      {project.afterImage && (
                        <div className="aspect-[16/10] relative overflow-hidden bg-white">
                          <img
                            src={project.afterImage}
                            alt="After"
                            className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105"
                          />
                          <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md text-slate-800 px-5 py-2 rounded-full text-[9px] uppercase tracking-[0.4em] font-bold border border-slate-100 shadow-sm">After</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="max-w-4xl px-4 text-center">
                    <span className="text-[11px] uppercase tracking-[0.5em] text-slate-300 mb-6 block font-bold">Project No. {idx + 1}</span>
                    <h3 className="font-display text-6xl md:text-7xl font-bold text-slate-800 mb-10 tracking-tighter leading-none">{project.title}</h3>
                    
                    {project.overview && (
                      <div className="max-w-2xl mx-auto mb-16">
                         <p className="text-slate-500 leading-relaxed font-medium tracking-wide text-xl italic">"{project.overview}"</p>
                      </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-10 border-t border-slate-100 pt-12">
                      {[
                        { label: "Location", val: project.location },
                        { label: "Size", val: project.area },
                        { label: "Year", val: project.year },
                        { label: "Budget", val: project.budgetRange },
                      ].filter(s => s.val).map(spec => (
                        <div key={spec.label}>
                          <p className="text-[10px] uppercase tracking-[0.4em] text-slate-300 font-bold mb-3">{spec.label}</p>
                          <p className="text-xs text-slate-600 font-bold tracking-widest uppercase">{spec.val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-40 px-10 bg-[#fef2f2]/30">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-24">
               <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-4 block font-bold">Testimonials</span>
               <h2 className="font-display text-7xl font-bold text-slate-800 tracking-tighter">Client Stories</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {portfolio.testimonials.map((t: Testimonial) => (
                <div key={t.id} className="bg-white p-16 rounded-[3rem] border border-slate-50 shadow-sm flex flex-col gap-10 hover:shadow-xl hover:shadow-slate-100 transition-all duration-500 group">
                  <div className="w-10 h-10 text-slate-200">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V11H12.017V10C12.017 7.79086 13.8079 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6739 18 19.017 18H17.017V21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 8.89543 2.017 10V11H0.017V10C0.017 7.79086 1.80787 6 4.017 6H7.017C8.67386 6 10.017 7.34315 10.017 9V15C10.017 16.6569 8.67386 18 7.017 18H5.017V21H2.017Z" /></svg>
                  </div>
                  <p className="text-2xl text-slate-600 leading-relaxed font-medium italic">"{t.content}"</p>
                  <div className="flex items-center gap-6 mt-auto border-t border-slate-50 pt-8">
                    {t.image && (
                      <img src={t.image} alt={t.clientName} className="w-16 h-16 rounded-full object-cover border-4 border-slate-50 shadow-sm" />
                    )}
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg tracking-tight">{t.clientName}</h4>
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{t.clientRole}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {portfolio.faqs.length > 0 && (
        <section className="py-40 px-10 bg-[#f5f3ff]/30">
          <div className="max-w-[1400px] mx-auto text-center">
            <div className="mb-24">
               <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-4 block font-bold">Information</span>
               <h2 className="font-display text-7xl font-bold text-slate-800 tracking-tighter">Common Questions</h2>
            </div>
            <div className="max-w-4xl mx-auto flex flex-col gap-8 text-left">
              {portfolio.faqs.map((faq: Faq) => (
                <div key={faq.id} className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 tracking-tight">{faq.question}</h3>
                  <p className="text-lg text-slate-500 leading-relaxed font-medium">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Simple Contact Section */}
      <section className="bg-[#f1f5f9] pt-24 pb-40 rounded-t-[5rem]">
        <div className="max-w-2xl mx-auto px-10 flex flex-col items-center">
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-10 block font-bold">Contact</span>
            <h2 className="font-display text-7xl font-bold text-slate-800 tracking-tighter mb-8">
              Let's work together
            </h2>
            <p className="text-slate-500 font-medium italic">Fill out the form below and I'll get back to you shortly.</p>
          </div>
          <div className="w-full">
            <LeadForm portfolioId={portfolio.id} />
          </div>
        </div>
      </section>

      <footer className="py-20 px-10 bg-white border-t border-slate-50">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <p className="text-[10px] uppercase tracking-[0.6em] text-slate-400 font-bold" suppressHydrationWarning>
            © {new Date().getFullYear()} {portfolio.studioName}
          </p>
          
          {portfolio.footerLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
              {portfolio.footerLinks.map((link: FooterLink) => (
                <a 
                  key={link.id} 
                  href={link.url} 
                  target="_blank"
                  className="text-[10px] uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 font-bold transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
