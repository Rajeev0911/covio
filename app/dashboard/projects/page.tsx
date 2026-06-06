import { getPortfolio } from "@/actions/portfolio";
import { ProjectsClient } from "@/components/portfolio/projects-client";

export default async function ProjectsPage() {
  const portfolio = await getPortfolio();

  if (!portfolio) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-medium text-stone-900 mb-8">Projects</h1>
        <div className="bg-white rounded-2xl border border-stone-100 p-8 text-center">
          <p className="text-stone-500 text-sm">Set up your profile first before adding projects.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <header className="mb-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-stone-400 mb-4 block font-medium">Exhibitions</span>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-5xl font-light text-[#1a1817] mb-2 tracking-tight italic">
              Project Gallery
            </h1>
            <p className="text-stone-400 text-sm font-light tracking-wide">A curated selection of your finest work.</p>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-bold mb-2">
            Volume: {portfolio.projects?.length ?? 0} <span className="text-stone-200 mx-2">|</span> Limit: 03
          </p>
        </div>
      </header>
      <ProjectsClient portfolioId={portfolio.id} projects={portfolio.projects ?? []} />
    </div>
  );
}