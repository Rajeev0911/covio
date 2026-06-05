import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/lead-form";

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
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Header */}
      <header className="pt-20 pb-16 px-8 max-w-4xl mx-auto text-center">
        <h1 className="font-display text-5xl md:text-6xl font-light text-stone-900 mb-4">
          {portfolio.studioName}
        </h1>
        {portfolio.bio && (
          <p className="text-stone-500 max-w-lg mx-auto leading-relaxed">{portfolio.bio}</p>
        )}
        {/* Social links */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {portfolio.instagram && (
            <a href={portfolio.instagram} target="_blank" className="text-xs text-stone-400 hover:text-stone-900 tracking-wider uppercase transition-colors">
              Instagram
            </a>
          )}
          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" className="text-xs text-stone-400 hover:text-stone-900 tracking-wider uppercase transition-colors">
              LinkedIn
            </a>
          )}
          {portfolio.whatsapp && (
            <a href={`https://wa.me/${portfolio.whatsapp.replace(/\D/g, "")}`} target="_blank" className="text-xs text-stone-400 hover:text-stone-900 tracking-wider uppercase transition-colors">
              WhatsApp
            </a>
          )}
        </div>
      </header>

      {/* Projects Grid */}
      {portfolio.projects.length > 0 && (
        <section className="max-w-5xl mx-auto px-8 pb-24">
          <p className="text-xs text-stone-400 uppercase tracking-[0.2em] mb-8">Selected Work</p>
          <div className="grid md:grid-cols-2 gap-6">
            {portfolio.projects.map((project: any) => (
              <div key={project.id} className="group">
                {/* Image */}
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 mb-4">
                  {project.afterImage || project.beforeImage ? (
                    <img
                      src={project.afterImage ?? project.beforeImage ?? ""}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center">
                      <span className="font-display text-4xl text-stone-300">{project.title[0]}</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="px-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-xl font-medium text-stone-900">{project.title}</h3>
                    {project.budgetRange && (
                      <span className="text-xs text-stone-400 ml-4 shrink-0">{project.budgetRange}</span>
                    )}
                  </div>
                  {project.overview && (
                    <p className="text-sm text-stone-500 leading-relaxed line-clamp-2">{project.overview}</p>
                  )}

                  {/* Expanded details */}
                  <details className="mt-3">
                    <summary className="text-xs text-stone-400 cursor-pointer hover:text-stone-700 transition-colors">
                      View details
                    </summary>
                    <div className="mt-4 space-y-4">
                      {project.beforeImage && project.afterImage && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-stone-400 mb-1.5">Before</p>
                            <img src={project.beforeImage} alt="Before" className="w-full aspect-[4/3] object-cover rounded-xl" />
                          </div>
                          <div>
                            <p className="text-xs text-stone-400 mb-1.5">After</p>
                            <img src={project.afterImage} alt="After" className="w-full aspect-[4/3] object-cover rounded-xl" />
                          </div>
                        </div>
                      )}
                      {[
                        { label: "Goals", val: project.goals },
                        { label: "Challenges", val: project.challenges },
                        { label: "Concept", val: project.concept },
                      ].filter((x) => x.val).map((x) => (
                        <div key={x.label}>
                          <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">{x.label}</p>
                          <p className="text-sm text-stone-600 leading-relaxed">{x.val}</p>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lead Form */}
      <section className="max-w-lg mx-auto px-8 pb-24">
        <div className="text-center mb-10">
          <p className="text-xs text-stone-400 uppercase tracking-[0.2em] mb-3">Get in Touch</p>
          <h2 className="font-display text-4xl font-light text-stone-900">
            Let&apos;s work together
          </h2>
        </div>
        <LeadForm portfolioId={portfolio.id} />
      </section>

      <footer className="border-t border-stone-100 py-6 px-8 text-center">
        <p className="text-xs text-stone-400">
          Portfolio by <a href="/" className="hover:text-stone-700 transition-colors">Covio</a>
        </p>
      </footer>
    </div>
  );
}