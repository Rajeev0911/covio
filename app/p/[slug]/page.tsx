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
    <div className="min-h-screen bg-[#fcfcfb]">
      {/* Friendly Header */}
      <header className="pt-40 pb-32 px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-8">
          <div className="max-w-4xl">
            <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-8 block font-bold">About Me</span>
            <h1 className="font-display text-[10vw] md:text-[8vw] font-bold text-slate-800 mb-4 tracking-tighter leading-[0.8] animate-fade-in">
              {portfolio.studioName}<span className="text-slate-200">.</span>
            </h1>
            <div className="max-w-2xl mt-8">
              <p className="text-lg text-slate-500 leading-relaxed font-medium tracking-wide italic">{portfolio.bio}</p>
            </div>
          </div>
        </div>
        
        {/* Social Links */}
        <div className="flex items-center gap-12 mt-20 border-t border-slate-100 pt-10">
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
              Chat on WhatsApp
            </a>
          )}
        </div>
      </header>

      {/* Projects Section */}
      {portfolio.projects.length > 0 && (
        <section className="px-10 max-w-[1400px] mx-auto pb-40">
          <div className="flex flex-col gap-32">
            {portfolio.projects.map((project: Project, idx: number) => (
              <div key={project.id} className="flex flex-col gap-12 group">
                {/* Image on Top */}
                <div className="w-full overflow-hidden rounded-[2.5rem] bg-white shadow-sm border border-slate-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-slate-50">
                    {project.beforeImage && (
                      <div className="aspect-video relative overflow-hidden bg-white">
                        <img
                          src={project.beforeImage}
                          alt="Before"
                          className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105"
                        />
                        <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-[9px] uppercase tracking-[0.4em] font-bold">Before</div>
                      </div>
                    )}
                    {project.afterImage && (
                      <div className="aspect-video relative overflow-hidden bg-white">
                        <img
                          src={project.afterImage}
                          alt="After"
                          className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105"
                        />
                        <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md text-slate-800 px-4 py-2 rounded-lg text-[9px] uppercase tracking-[0.4em] font-bold">After</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details Below Image */}
                <div className="max-w-4xl px-4">
                  <span className="text-[11px] uppercase tracking-[0.5em] text-slate-300 mb-4 block font-bold">Project {idx + 1}</span>
                  <h3 className="font-display text-6xl font-bold text-slate-800 mb-8 tracking-tighter leading-none">{project.title}</h3>
                  
                  {project.overview && (
                    <p className="text-slate-500 leading-loose font-medium tracking-wide text-lg mb-10 border-l-2 border-slate-200 pl-8 italic">{project.overview}</p>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-10 border-t border-slate-100 pt-10">
                    {[
                      { label: "Location", val: project.location },
                      { label: "Size", val: project.area },
                      { label: "Year", val: project.year },
                      { label: "Budget", val: project.budgetRange },
                    ].filter(s => s.val).map(spec => (
                      <div key={spec.label}>
                        <p className="text-[10px] uppercase tracking-[0.4em] text-slate-300 font-bold mb-2">{spec.label}</p>
                        <p className="text-xs text-slate-600 font-bold tracking-widest uppercase">{spec.val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Simple Contact Section */}
      <section className="bg-slate-50 pt-24 pb-40 rounded-t-[5rem]">
        <div className="max-w-xl mx-auto px-10">
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.6em] text-slate-400 mb-10 block font-bold">Contact</span>
            <h2 className="font-display text-7xl font-bold text-slate-800 tracking-tighter">
              Let's work together
            </h2>
          </div>
          <LeadForm portfolioId={portfolio.id} />
        </div>
      </section>

      <footer className="py-20 px-10 text-center bg-white border-t border-slate-50">
        <p className="text-[10px] uppercase tracking-[0.6em] text-slate-400 font-bold">
          © {new Date().getFullYear()} {portfolio.studioName}
        </p>
      </footer>
    </div>
  );
}