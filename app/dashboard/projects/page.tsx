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

  const category = portfolio.category || "Interior Design";
  const projectTitle = category === "PG" ? "My Rooms" : category === "Flat" ? "My Units" : "My Projects";

  return (
    <div className="max-w-4xl">
      <header className="mb-12">
        <span className="text-[11px] uppercase tracking-[0.5em] text-slate-400 mb-6 block font-bold">Gallery</span>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-8xl font-bold text-slate-800 mb-6 tracking-tighter leading-none">
              {projectTitle}
            </h1>
            <p className="text-slate-500 text-lg font-medium tracking-wide">
              {category === "PG" ? "Manage the rooms and amenities of your PG." : category === "Flat" ? "Manage your available flats and units." : "Manage the projects shown on your website."}
            </p>
          </div>
          <div className="text-right pb-2">
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400 font-bold">
              {portfolio.projects?.length ?? 0} / 3 Used
            </p>
          </div>
        </div>
      </header>
      <ProjectsClient 
        portfolioId={portfolio.id} 
        projects={portfolio.projects ?? []} 
        category={category}
      />
    </div>
  );
}