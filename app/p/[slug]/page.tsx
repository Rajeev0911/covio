import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/lead-form";
import type { Project } from "@/types";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
    include: { projects: { orderBy: { createdAt: "desc" } } },
  });

  if (!portfolio) notFound();

  return (
    <div className="min-h-screen bg-white">
      {/* High-Impact Header */}
      <header className="pt-40 pb-32 px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-12">
          <div className="max-w-4xl">
            <span className="text-[11px] uppercase tracking-[0.6em] text-stone-400 mb-8 block font-bold">Designer Anthology</span>
            <h1 className="font-display text-[10vw] md:text-[8vw] font-bold text-black mb-8 tracking-tighter leading-[0.8] animate-fade-in">
              {portfolio.studioName}<span className="text-stone-200">.</span>
            </h1>
          </div>
          <div className="md:w-72 border-l-4 border-black pl-8 mb-4">
            <p className="text-sm text-black leading-relaxed font-medium tracking-wide">{portfolio.bio}</p>
          </div>
        </div>
        
        {/* Architectural Navigation */}
        <div className="flex items-center gap-12 mt-20 border-t-2 border-black pt-10">
          {portfolio.instagram && (
            <a 
              href={portfolio.instagram.startsWith('http') ? portfolio.instagram : `https://${portfolio.instagram}`} 
              target="_blank" 
              className="text-[11px] text-black hover:italic tracking-[0.4em] uppercase font-bold transition-all"
            >
              Instagram
            </a>
          )}
          {portfolio.linkedin && (
            <a 
              href={portfolio.linkedin.startsWith('http') ? portfolio.linkedin : `https://${portfolio.linkedin}`} 
              target="_blank" 
              className="text-[11px] text-black hover:italic tracking-[0.4em] uppercase font-bold transition-all"
            >
              LinkedIn
            </a>
          )}
          {portfolio.whatsapp && (
            <a href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`} target="_blank" className="text-[11px] text-black hover:italic tracking-[0.4em] uppercase font-bold transition-all">
              Consultation
            </a>
          )}
        </div>
      </header>

      {/* Gallery Exhibition */}
      {portfolio.projects.length > 0 && (
        <section className="px-10 max-w-[1400px] mx-auto pb-60">
          <div className="flex flex-col gap-60">
            {portfolio.projects.map((project: Project, idx: number) => (
              <div key={project.id} className="grid grid-cols-12 gap-10 group">
                {/* Immersive Image Display */}
                <div className="col-span-12 md:col-span-8 overflow-hidden bg-black relative">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[2px] bg-black">
                    {project.beforeImage && (
                      <div className="aspect-[3/4] relative overflow-hidden bg-white">
                        <img
                          src={project.beforeImage}
                          alt="Before"
                          className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-110"
                        />
                        <div className="absolute top-6 left-6 bg-black text-white px-4 py-2 text-[9px] uppercase tracking-[0.4em] font-bold">Archives / 01</div>
                      </div>
                    )}
                    {project.afterImage && (
                      <div className="aspect-[3/4] relative overflow-hidden bg-white">
                        <img
                          src={project.afterImage}
                          alt="After"
                          className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-110"
                        />
                        <div className="absolute top-6 right-6 bg-black text-white px-4 py-2 text-[9px] uppercase tracking-[0.4em] font-bold">Vision / 02</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Narrative */}
                <div className="col-span-12 md:col-span-4 flex flex-col justify-center">
                  <span className="text-[11px] uppercase tracking-[0.5em] text-stone-300 mb-8 block font-bold">Exhibition No. {idx + 1}</span>
                  <h3 className="font-display text-6xl font-bold text-black mb-10 tracking-tighter leading-none transition-all duration-700">{project.title}</h3>
                  
                  {project.overview && (
                    <p className="text-black leading-loose font-medium tracking-wide text-base mb-12 border-l-4 border-black pl-8 italic">{project.overview}</p>
                  )}

                  <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t-2 border-black pt-10">
                    {[
                      { label: "Location", val: project.location },
                      { label: "Scale", val: project.area },
                      { label: "Completed", val: project.year },
                      { label: "Investment", val: project.budgetRange },
                    ].filter(s => s.val).map(spec => (
                      <div key={spec.label}>
                        <p className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold mb-2">{spec.label}</p>
                        <p className="text-xs text-black font-bold tracking-widest uppercase">{spec.val}</p>
                      </div>
                    ))}
                    {project.services && (
                      <div className="col-span-2">
                        <p className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold mb-2">Services</p>
                        <p className="text-xs text-black font-bold tracking-widest uppercase">{project.services}</p>
                      </div>
                    )}
                    {project.concept && (
                      <div className="col-span-2 mt-4">
                        <p className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold mb-2">Intent</p>
                        <p className="text-xs text-black font-bold tracking-widest uppercase leading-relaxed">{project.concept}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Strong Inquiry Section */}
      <section className="bg-[#111111] py-60">
        <div className="max-w-xl mx-auto px-10">
          <div className="text-center mb-24">
            <span className="text-[11px] uppercase tracking-[0.6em] text-stone-400 mb-10 block font-bold">Collaboration</span>
            <h2 className="font-display text-7xl font-bold text-white italic tracking-tighter">
              Initiate a Commission
            </h2>
          </div>
          <LeadForm portfolioId={portfolio.id} />
        </div>
      </section>

      <footer className="py-20 px-10 text-center bg-white border-t border-stone-100">
        <p className="text-[10px] uppercase tracking-[0.6em] text-black font-bold">
          © {new Date().getFullYear()} Covio Studio — Pure Design Architecture
        </p>
      </footer>
    </div>
  );
}