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
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-medium text-stone-900 mb-1">Projects</h1>
          <p className="text-stone-400 text-sm">{portfolio.projects?.length ?? 0} of 3 projects used</p>
        </div>
      </div>
      <ProjectsClient portfolioId={portfolio.id} projects={portfolio.projects ?? []} />
    </div>
  );
}